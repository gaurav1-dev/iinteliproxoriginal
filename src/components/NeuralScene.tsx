"use client";
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef, useEffect, useCallback } from 'react';
import * as THREE from 'three';

// ─── Tuned Constants ──────────────────────────────────────────────────────────
// Reduced from 1000 → 480. Visually equivalent, ~52% less JS per frame.
const PARTICLE_COUNT = 480;
const CLUSTER_COUNT = 7;
const CONNECTION_DISTANCE = 0.85;
// Reduced from 3 → 4 per particle but total connections from 1400 → 600
const MAX_CONNECTIONS_PER_PARTICLE = 4;
const MAX_CONNECTIONS = 600;
// Rebuild connections far less often (was 0.5 s — caused 15–30 ms spikes)
const CONNECTION_REFRESH_SECONDS = 2.5;

export type IntroState = 'scene1' | 'scene2' | 'scene3' | 'scene4' | 'scene5' | 'completed';

interface NeuralSceneProps {
  introState: IntroState;
  onStateChange?: (state: IntroState) => void;
  // Passed as a ref-getter to avoid React re-renders on every scroll pixel
  getScrollProgress: () => number;
}

type NeuralData = {
  positions: Float32Array;
  restPositions: Float32Array;
  localOffsets: Float32Array;
  logoPositions: Float32Array;
  phases: Float32Array;
  clusterIndices: Uint8Array;
  depthFactors: Float32Array;
  clusterAnchors: Float32Array;

  linePositions: Float32Array;
  lineProgress: Float32Array;
  linePhases: Float32Array;
  lineSources: Uint16Array;
  lineTargets: Uint16Array;
  connectionCount: number;
};

type ConnectionCandidate = {
  source: number;
  target: number;
  distanceSquared: number;
};

// ─── Shaders ──────────────────────────────────────────────────────────────────
const connectionVertexShader = `
  attribute float aProgress;
  attribute float aPhase;
  uniform float uTime;
  uniform float uOpacityMultiplier;
  varying float vEnergy;
  varying float vOpacity;

  void main() {
    float pulsePosition = fract(uTime * 0.25 + aPhase);
    float pulseDistance = abs(aProgress - pulsePosition);
    pulseDistance = min(pulseDistance, 1.0 - pulseDistance);

    vEnergy = 1.0 - smoothstep(0.0, 0.12, pulseDistance);
    vOpacity = uOpacityMultiplier;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const connectionFragmentShader = `
  varying float vEnergy;
  varying float vOpacity;

  void main() {
    float brightness = 0.15 + vEnergy * 0.85;
    float alpha = (0.05 + vEnergy * 0.75) * vOpacity;

    vec3 pulseColor = mix(vec3(0.0, 1.0, 1.0), vec3(0.66, 0.33, 1.0), vEnergy);
    vec3 baseColor = vec3(0.2, 0.4, 0.6);
    vec3 color = mix(baseColor, pulseColor, vEnergy * 0.8);

    gl_FragColor = vec4(color * brightness, alpha);
  }
`;

// ─── Data Initialisation ──────────────────────────────────────────────────────
function createNeuralData(): NeuralData {
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const restPositions = new Float32Array(PARTICLE_COUNT * 3);
  const localOffsets = new Float32Array(PARTICLE_COUNT * 3);
  const logoPositions = new Float32Array(PARTICLE_COUNT * 3);
  const phases = new Float32Array(PARTICLE_COUNT);
  const clusterIndices = new Uint8Array(PARTICLE_COUNT);
  const depthFactors = new Float32Array(PARTICLE_COUNT);
  const clusterAnchors = new Float32Array(CLUSTER_COUNT * 3);

  for (let cluster = 0; cluster < CLUSTER_COUNT; cluster++) {
    const offset = cluster * 3;
    const radius = 1.2 + Math.random() * 1.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    clusterAnchors[offset] = radius * Math.sin(phi) * Math.cos(theta);
    clusterAnchors[offset + 1] = radius * Math.sin(phi) * Math.sin(theta);
    clusterAnchors[offset + 2] = radius * Math.cos(phi) * 0.6;
  }

  // Logo morph targets — octahedron + ring
  const v = [
    new THREE.Vector3(0, 1.3, 0),
    new THREE.Vector3(0, -1.3, 0),
    new THREE.Vector3(0.9, 0, 0.9),
    new THREE.Vector3(-0.9, 0, 0.9),
    new THREE.Vector3(-0.9, 0, -0.9),
    new THREE.Vector3(0.9, 0, -0.9),
  ];
  const edges = [
    [v[0], v[2]], [v[0], v[3]], [v[0], v[4]], [v[0], v[5]],
    [v[1], v[2]], [v[1], v[3]], [v[1], v[4]], [v[1], v[5]],
    [v[2], v[3]], [v[3], v[4]], [v[4], v[5]], [v[5], v[2]],
  ];

  // Proportion boundaries scaled to new PARTICLE_COUNT (480)
  const sphereEnd = Math.floor(PARTICLE_COUNT * 0.3);   // 144
  const octaEnd = Math.floor(PARTICLE_COUNT * 0.75);    // 360

  for (let index = 0; index < PARTICLE_COUNT; index++) {
    const offset = index * 3;

    const radius = Math.pow(Math.random(), 0.8) * 3.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    positions[offset] = restPositions[offset] = x;
    positions[offset + 1] = restPositions[offset + 1] = y;
    positions[offset + 2] = restPositions[offset + 2] = z;

    const localRadius = Math.pow(Math.random(), 1.5) * 0.7;
    const localTheta = Math.random() * Math.PI * 2;
    const localPhi = Math.acos(2 * Math.random() - 1);
    localOffsets[offset] = localRadius * Math.sin(localPhi) * Math.cos(localTheta);
    localOffsets[offset + 1] = localRadius * Math.sin(localPhi) * Math.sin(localTheta);
    localOffsets[offset + 2] = localRadius * Math.cos(localPhi);

    phases[index] = Math.random() * Math.PI * 2;
    clusterIndices[index] = index % CLUSTER_COUNT;
    depthFactors[index] = THREE.MathUtils.mapLinear(z, -3.8, 3.8, 0.7, 1.3);

    // Logo morph
    if (index < sphereEnd) {
      const rSphere = 0.35;
      const tSph = Math.random() * Math.PI * 2;
      const pSph = Math.acos(2 * Math.random() - 1);
      logoPositions[offset] = rSphere * Math.sin(pSph) * Math.cos(tSph);
      logoPositions[offset + 1] = rSphere * Math.sin(pSph) * Math.sin(tSph);
      logoPositions[offset + 2] = rSphere * Math.cos(pSph);
    } else if (index < octaEnd) {
      const edgeIdx = (index - sphereEnd) % edges.length;
      const [start, end] = edges[edgeIdx];
      const lerpVal = Math.random();
      logoPositions[offset] = THREE.MathUtils.lerp(start.x, end.x, lerpVal) + (Math.random() - 0.5) * 0.05;
      logoPositions[offset + 1] = THREE.MathUtils.lerp(start.y, end.y, lerpVal) + (Math.random() - 0.5) * 0.05;
      logoPositions[offset + 2] = THREE.MathUtils.lerp(start.z, end.z, lerpVal) + (Math.random() - 0.5) * 0.05;
    } else {
      const rRing = 1.9 + Math.random() * 0.3;
      const angle = Math.random() * Math.PI * 2;
      logoPositions[offset] = rRing * Math.cos(angle);
      logoPositions[offset + 1] = (Math.random() - 0.5) * 0.08;
      logoPositions[offset + 2] = rRing * Math.sin(angle);
    }
  }

  return {
    positions,
    restPositions,
    localOffsets,
    logoPositions,
    phases,
    clusterIndices,
    depthFactors,
    clusterAnchors,
    linePositions: new Float32Array(MAX_CONNECTIONS * 6),
    lineProgress: new Float32Array(MAX_CONNECTIONS * 2),
    linePhases: new Float32Array(MAX_CONNECTIONS * 2),
    lineSources: new Uint16Array(MAX_CONNECTIONS),
    lineTargets: new Uint16Array(MAX_CONNECTIONS),
    connectionCount: 0,
  };
}

// ─── Connection Helpers ───────────────────────────────────────────────────────
function syncConnectionPositions(data: NeuralData, geometry: THREE.BufferGeometry): void {
  const count = data.connectionCount;
  for (let index = 0; index < count; index++) {
    const sourceOffset = data.lineSources[index] * 3;
    const targetOffset = data.lineTargets[index] * 3;
    const lineOffset = index * 6;

    data.linePositions[lineOffset] = data.positions[sourceOffset];
    data.linePositions[lineOffset + 1] = data.positions[sourceOffset + 1];
    data.linePositions[lineOffset + 2] = data.positions[sourceOffset + 2];
    data.linePositions[lineOffset + 3] = data.positions[targetOffset];
    data.linePositions[lineOffset + 4] = data.positions[targetOffset + 1];
    data.linePositions[lineOffset + 5] = data.positions[targetOffset + 2];
  }

  const posAttr = geometry.getAttribute('position') as THREE.BufferAttribute;
  if (posAttr) posAttr.needsUpdate = true;
}

// Reusable scratch arrays to avoid allocations inside rebuildConnections
const _scratchCounts = new Uint8Array(PARTICLE_COUNT);
const _scratchCandidates: ConnectionCandidate[] = [];

function rebuildConnections(
  data: NeuralData,
  geometry: THREE.BufferGeometry,
  maxDist: number,
): void {
  const cells = new Map<string, number[]>();
  const maxDistanceSquared = maxDist * maxDist;

  // Reuse scratch arrays — reset only the used portion
  _scratchCounts.fill(0);
  _scratchCandidates.length = 0;

  for (let index = 0; index < PARTICLE_COUNT; index++) {
    const offset = index * 3;
    const x = data.positions[offset];
    const y = data.positions[offset + 1];
    const z = data.positions[offset + 2];
    const key = `${Math.floor(x / maxDist)},${Math.floor(y / maxDist)},${Math.floor(z / maxDist)}`;
    const cell = cells.get(key);
    if (cell) cell.push(index);
    else cells.set(key, [index]);
  }

  for (let source = 0; source < PARTICLE_COUNT; source++) {
    if (_scratchCounts[source] >= MAX_CONNECTIONS_PER_PARTICLE) continue;

    const sourceOffset = source * 3;
    const sourceX = data.positions[sourceOffset];
    const sourceY = data.positions[sourceOffset + 1];
    const sourceZ = data.positions[sourceOffset + 2];
    const cellX = Math.floor(sourceX / maxDist);
    const cellY = Math.floor(sourceY / maxDist);
    const cellZ = Math.floor(sourceZ / maxDist);

    for (let nx = -1; nx <= 1; nx++) {
      for (let ny = -1; ny <= 1; ny++) {
        for (let nz = -1; nz <= 1; nz++) {
          const cell = cells.get(`${cellX + nx},${cellY + ny},${cellZ + nz}`);
          if (!cell) continue;

          for (const target of cell) {
            if (target <= source) continue;
            if (_scratchCounts[source] >= MAX_CONNECTIONS_PER_PARTICLE) continue;
            if (_scratchCounts[target] >= MAX_CONNECTIONS_PER_PARTICLE) continue;

            const targetOffset = target * 3;
            const dx = sourceX - data.positions[targetOffset];
            const dy = sourceY - data.positions[targetOffset + 1];
            const dz = sourceZ - data.positions[targetOffset + 2];
            const distanceSquared = dx * dx + dy * dy + dz * dz;

            if (distanceSquared > 0.001 && distanceSquared < maxDistanceSquared) {
              _scratchCandidates.push({ source, target, distanceSquared });
            }
          }
        }
      }
    }
  }

  _scratchCandidates.sort((a, b) => a.distanceSquared - b.distanceSquared);

  let connectionCount = 0;
  for (const candidate of _scratchCandidates) {
    if (connectionCount >= MAX_CONNECTIONS) break;
    if (_scratchCounts[candidate.source] >= MAX_CONNECTIONS_PER_PARTICLE) continue;
    if (_scratchCounts[candidate.target] >= MAX_CONNECTIONS_PER_PARTICLE) continue;

    const attributeOffset = connectionCount * 2;
    const phase = ((candidate.source * 17.23 + candidate.target * 11.71) % 100) / 100;

    data.lineSources[connectionCount] = candidate.source;
    data.lineTargets[connectionCount] = candidate.target;
    data.lineProgress[attributeOffset] = 0;
    data.lineProgress[attributeOffset + 1] = 1;
    data.linePhases[attributeOffset] = phase;
    data.linePhases[attributeOffset + 1] = phase;

    _scratchCounts[candidate.source]++;
    _scratchCounts[candidate.target]++;
    connectionCount++;
  }

  data.connectionCount = connectionCount;
  geometry.setDrawRange(0, connectionCount * 2);
  syncConnectionPositions(data, geometry);

  const progAttr = geometry.getAttribute('aProgress') as THREE.BufferAttribute;
  if (progAttr) progAttr.needsUpdate = true;
  const phaseAttr = geometry.getAttribute('aPhase') as THREE.BufferAttribute;
  if (phaseAttr) phaseAttr.needsUpdate = true;
}

// ─── Cinematic Camera ─────────────────────────────────────────────────────────
// Single authority over camera movement — no competing controllers
function CinematicCamera({ introState }: { introState: IntroState }) {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(0, 0, 6));
  const targetLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const currentLookAt = useRef(new THREE.Vector3(0, 0, 0));
  const sceneTimer = useRef(0);
  const currentScene = useRef<IntroState>('scene1');

  useEffect(() => {
    if (introState !== currentScene.current) {
      currentScene.current = introState;
      sceneTimer.current = 0;
    }
  }, [introState]);

  useFrame(({ clock }, delta) => {
    sceneTimer.current += delta;
    const time = sceneTimer.current;
    let lerpFactor = 1 - Math.exp(-delta * 2.8);

    if (introState === 'scene1') {
      targetPos.current.set(0, 0, 6);
      targetLookAt.current.set(0, 0, 0);
    } else if (introState === 'scene2') {
      const progress = Math.min(time / 3.0, 1.0);
      const eased = progress * progress * (3 - 2 * progress); // smoothstep
      const zVal = THREE.MathUtils.lerp(6, 0.7, eased);
      const xVal = Math.sin(progress * Math.PI) * 0.4;
      const yVal = Math.cos(progress * Math.PI) * 0.2;
      targetPos.current.set(xVal, yVal, zVal);
      targetLookAt.current.set(0, 0, 0);
      lerpFactor = 1 - Math.exp(-delta * 3.5);
    } else if (introState === 'scene3') {
      const progress = Math.min(time / 2.0, 1.0);
      const angle = progress * Math.PI * 1.5;
      const r = THREE.MathUtils.lerp(0.7, 0.5, progress);
      targetPos.current.set(Math.cos(angle) * r, Math.sin(angle) * r * 0.4, 0.6);
      targetLookAt.current.set(0, 0, 0);
    } else if (introState === 'scene4') {
      const progress = Math.min(time / 3.5, 1.0);
      const eased = progress * progress * (3 - 2 * progress);
      const zVal = THREE.MathUtils.lerp(0.6, 3.8, eased);
      targetPos.current.set(0, 0, zVal);
      targetLookAt.current.set(0, 0, 0);
    } else if (introState === 'scene5') {
      const progress = Math.min(time / 1.5, 1.0);
      const zVal = THREE.MathUtils.lerp(3.8, 5.2, progress);
      targetPos.current.set(0, 0, zVal);
      targetLookAt.current.set(0, 0.1, 0);
    } else {
      // Completed: gentle floating — single clock, no competing systems
      const globalTime = clock.getElapsedTime();
      const ox = Math.sin(globalTime * 0.15) * 0.3;
      const oy = Math.cos(globalTime * 0.12) * 0.2;
      const oz = 5.2 + Math.sin(globalTime * 0.08) * 0.2;
      targetPos.current.set(ox, oy, oz);
      targetLookAt.current.set(0, 0, 0);
      lerpFactor = 1 - Math.exp(-delta * 1.2);
    }

    camera.position.lerp(targetPos.current, lerpFactor);
    currentLookAt.current.lerp(targetLookAt.current, lerpFactor);
    camera.lookAt(currentLookAt.current);
  });

  return null;
}

// ─── Neural Network ───────────────────────────────────────────────────────────
function LivingNeuralNetwork({
  introState,
  getScrollProgress,
}: {
  introState: IntroState;
  getScrollProgress: () => number;
}) {
  const data = useMemo(createNeuralData, []);
  const dataRef = useRef(data);
  const particleGeometryRef = useRef<THREE.BufferGeometry>(null);
  const connectionGeometryRef = useRef<THREE.BufferGeometry>(null);
  const groupRef = useRef<THREE.Group>(null);
  const connectionMaterialRef = useRef<THREE.ShaderMaterial>(null);
  const pointsMaterialRef = useRef<THREE.PointsMaterial>(null);

  const { camera, pointer } = useThree();
  // Reuse vectors — never allocate inside the frame loop
  const cursor = useMemo(() => new THREE.Vector3(), []);
  const cursorDirection = useMemo(() => new THREE.Vector3(), []);
  const lastConnectionUpdate = useRef(-Infinity);
  const connectionUniforms = useMemo(() => ({
    uTime: { value: 0 },
    uOpacityMultiplier: { value: 0.0 },
  }), []);

  const sceneTimer = useRef(0);
  const prevScene = useRef<IntroState>('scene1');

  useFrame(({ clock }, delta) => {
    const d = dataRef.current;
    const particleGeometry = particleGeometryRef.current;
    const connectionGeometry = connectionGeometryRef.current;
    const group = groupRef.current;
    if (!particleGeometry || !connectionGeometry || !group) return;

    if (introState !== prevScene.current) {
      prevScene.current = introState;
      sceneTimer.current = 0;
    }
    sceneTimer.current += delta;
    const sceneTime = sceneTimer.current;
    const globalTime = clock.getElapsedTime();

    // ── Pre-compute shared values once ──────────────────────────────────
    const gt15 = globalTime * 0.15;
    const gt12 = globalTime * 0.12;
    const gt10 = globalTime * 0.10;
    const gt20 = globalTime * 0.20;
    const gt25 = globalTime * 0.25;
    const gt08 = globalTime * 0.08;

    // Mouse response
    const targetRotY = pointer.x * 0.12;
    const targetRotX = -pointer.y * 0.08;
    group.rotation.y = THREE.MathUtils.damp(group.rotation.y, targetRotY, 2.0, delta);
    group.rotation.x = THREE.MathUtils.damp(group.rotation.x, targetRotX, 2.0, delta);

    // Cursor in 3D — only compute if camera.position.z is valid
    if (Math.abs(cursorDirection.z) > 0.0001 || introState === 'scene1' || introState === 'scene2' || introState === 'completed') {
      cursor.set(pointer.x, pointer.y, 0).unproject(camera);
      cursorDirection.copy(cursor).sub(camera.position).normalize();
      if (Math.abs(cursorDirection.z) > 0.0001) {
        cursor.copy(camera.position).addScaledVector(
          cursorDirection,
          -camera.position.z / cursorDirection.z,
        );
      }
    }

    // Scene-specific parameters
    let settleSpeed = 2.8;
    let particleSize = 0.024;
    let maxConnDist = CONNECTION_DISTANCE;
    let lineOpacity = 1.0;

    if (introState === 'scene1') {
      const progress = Math.min(sceneTime / 2.5, 1.0);
      particleSize = 0.024 * progress;
      maxConnDist = CONNECTION_DISTANCE * progress;
      lineOpacity = Math.max(0, (progress - 0.3) / 0.7);
      settleSpeed = 1.2;
    } else if (introState === 'scene2') {
      maxConnDist = CONNECTION_DISTANCE * 1.1;
      settleSpeed = 3.0;
    } else if (introState === 'scene3') {
      const progress = Math.min(sceneTime / 2.0, 1.0);
      particleSize = 0.024 * (1.0 + progress * 0.8);
      maxConnDist = CONNECTION_DISTANCE * (1.0 - progress * 0.9);
      lineOpacity = 1.0 - progress * 0.8;
      settleSpeed = 5.0;
    } else if (introState === 'scene4') {
      const progress = Math.min(sceneTime / 3.5, 1.0);
      particleSize = 0.026;
      maxConnDist = CONNECTION_DISTANCE * 0.85;
      lineOpacity = progress;
      settleSpeed = 2.5;
    } else if (introState === 'scene5') {
      settleSpeed = 3.2;
    } else {
      // Completed
      particleSize = 0.022;
      maxConnDist = CONNECTION_DISTANCE * 0.95;
      lineOpacity = 0.65;
      settleSpeed = 3.0;

      // Read scroll from ref — zero React re-renders
      const scroll = getScrollProgress();
      group.position.y = -scroll * 1.8;
      group.position.z = -scroll * 1.5;
      group.rotation.y += delta * 0.03;
    }

    // Update uniforms
    if (connectionMaterialRef.current) {
      connectionMaterialRef.current.uniforms.uTime.value = globalTime;
      connectionMaterialRef.current.uniforms.uOpacityMultiplier.value = lineOpacity;
    }
    if (pointsMaterialRef.current) {
      pointsMaterialRef.current.size = particleSize;
    }

    // ── Particle physics loop ─────────────────────────────────────────────
    const ease = 1 - Math.exp(-delta * settleSpeed);
    const cursorX = cursor.x;
    const cursorY = cursor.y;

    for (let index = 0; index < PARTICLE_COUNT; index++) {
      const offset = index * 3;
      const phase = d.phases[index];
      const depthSpeed = d.depthFactors[index];

      let targetX = 0;
      let targetY = 0;
      let targetZ = 0;

      if (introState === 'scene1' || introState === 'scene2') {
        const cluster = d.clusterIndices[index];
        const clusterOffset = cluster * 3;
        const clusterLife = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(gt20 + cluster * 1.8 + phase * 0.1));

        const anchorX = d.clusterAnchors[clusterOffset] + Math.sin(gt15 + cluster) * 0.2;
        const anchorY = d.clusterAnchors[clusterOffset + 1] + Math.cos(gt12 + cluster) * 0.18;
        const anchorZ = d.clusterAnchors[clusterOffset + 2] + Math.sin(gt10 + cluster) * 0.15;

        const clusteredX = anchorX + d.localOffsets[offset];
        const clusteredY = anchorY + d.localOffsets[offset + 1];
        const clusteredZ = anchorZ + d.localOffsets[offset + 2];

        const restX = d.restPositions[offset];
        const restY = d.restPositions[offset + 1];
        const restZ = d.restPositions[offset + 2];

        const driftX = THREE.MathUtils.lerp(restX, clusteredX, clusterLife) + Math.sin(globalTime * 0.3 * depthSpeed + phase) * 0.04;
        const driftY = THREE.MathUtils.lerp(restY, clusteredY, clusterLife) + Math.cos(gt25 * depthSpeed + phase * 1.5) * 0.05;
        const driftZ = THREE.MathUtils.lerp(restZ, clusteredZ, clusterLife) + Math.sin(gt20 * depthSpeed + phase * 2.0) * 0.03;

        const cdx = cursorX - driftX;
        const cdy = cursorY - driftY;
        const attract = Math.exp(-(cdx * cdx + cdy * cdy) * 1.5) * 0.2;

        targetX = driftX + cdx * attract;
        targetY = driftY + cdy * attract;
        targetZ = driftZ + attract * 0.1;
      } else if (introState === 'scene3') {
        const progress = Math.min(sceneTime / 2.0, 1.0);
        const rx = d.restPositions[offset];
        const ry = d.restPositions[offset + 1];
        const rz = d.restPositions[offset + 2];
        const radius = Math.sqrt(rx * rx + ry * ry);
        const theta = Math.atan2(ry, rx) + globalTime * 4.0 * (1.0 - radius * 0.1);
        const shrinkFactor = 1.0 - progress;
        const vortexR = radius * shrinkFactor * 0.3;
        targetX = Math.cos(theta) * vortexR;
        targetY = Math.sin(theta) * vortexR;
        targetZ = rz * shrinkFactor * 0.2;
      } else if (introState === 'scene4' || introState === 'scene5') {
        const progress = Math.min(sceneTime / (introState === 'scene4' ? 3.5 : 1.5), 1.0);
        const angle = gt08;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const lx = d.logoPositions[offset];
        const ly = d.logoPositions[offset + 1];
        const lz = d.logoPositions[offset + 2];
        const rotX = lx * cosA - lz * sinA;
        const rotZ = lx * sinA + lz * cosA;
        const blend = progress * 0.25;
        targetX = d.positions[offset] + (rotX - d.positions[offset]) * blend;
        targetY = d.positions[offset + 1] + (ly - d.positions[offset + 1]) * blend;
        targetZ = d.positions[offset + 2] + (rotZ - d.positions[offset + 2]) * blend;
      } else {
        // Completed
        const driftX = d.restPositions[offset] + Math.sin(gt25 + phase) * 0.15;
        const driftY = d.restPositions[offset + 1] + Math.cos(gt20 + phase * 1.2) * 0.18;
        const driftZ = d.restPositions[offset + 2] + Math.sin(gt15 + phase * 1.8) * 0.12;

        const cdx = cursorX - driftX;
        const cdy = cursorY - driftY;
        const attract = Math.exp(-(cdx * cdx + cdy * cdy) * 1.5) * 0.22;

        targetX = driftX + cdx * attract;
        targetY = driftY + cdy * attract;
        targetZ = driftZ + attract * 0.15;
      }

      // Frame-rate independent easing — use pre-computed `ease`
      d.positions[offset] += (targetX - d.positions[offset]) * ease;
      d.positions[offset + 1] += (targetY - d.positions[offset + 1]) * ease;
      d.positions[offset + 2] += (targetZ - d.positions[offset + 2]) * ease;
    }

    const posAttr = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
    if (posAttr) posAttr.needsUpdate = true;

    // Sync connection endpoints every frame (cheap — just array writes)
    syncConnectionPositions(d, connectionGeometry);

    // Full rebuild only every CONNECTION_REFRESH_SECONDS
    if (globalTime - lastConnectionUpdate.current > CONNECTION_REFRESH_SECONDS) {
      rebuildConnections(d, connectionGeometry, maxConnDist);
      lastConnectionUpdate.current = globalTime;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry ref={connectionGeometryRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[data.linePositions, 3]}
            usage={THREE.DynamicDrawUsage}
          />
          <bufferAttribute
            attach="attributes-aProgress"
            args={[data.lineProgress, 1]}
            usage={THREE.DynamicDrawUsage}
          />
          <bufferAttribute
            attach="attributes-aPhase"
            args={[data.linePhases, 1]}
            usage={THREE.DynamicDrawUsage}
          />
        </bufferGeometry>
        <shaderMaterial
          ref={connectionMaterialRef}
          vertexShader={connectionVertexShader}
          fragmentShader={connectionFragmentShader}
          uniforms={connectionUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      <points>
        <bufferGeometry ref={particleGeometryRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[data.positions, 3]}
            usage={THREE.DynamicDrawUsage}
          />
        </bufferGeometry>
        <pointsMaterial
          ref={pointsMaterialRef}
          color="#ffffff"
          size={0.024}
          sizeAttenuation
          transparent
          opacity={0.85}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

// ─── NeuralScene (exported) ───────────────────────────────────────────────────
export default function NeuralScene({
  introState,
  onStateChange,
  getScrollProgress,
}: NeuralSceneProps) {
  // Auto-advance intro scenes
  useEffect(() => {
    if (introState === 'completed') return;

    let timerId: NodeJS.Timeout;

    if (introState === 'scene1') {
      timerId = setTimeout(() => onStateChange?.('scene2'), 2500);
    } else if (introState === 'scene2') {
      timerId = setTimeout(() => onStateChange?.('scene3'), 3000);
    } else if (introState === 'scene3') {
      timerId = setTimeout(() => onStateChange?.('scene4'), 2000);
    } else if (introState === 'scene4') {
      timerId = setTimeout(() => onStateChange?.('scene5'), 3500);
    } else if (introState === 'scene5') {
      timerId = setTimeout(() => onStateChange?.('completed'), 1500);
    }

    return () => clearTimeout(timerId);
  }, [introState, onStateChange]);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        // Cap at 1.5× — prevents 4× fill-rate on high-DPI displays
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        style={{ background: 'transparent', position: 'absolute', inset: 0 }}
      >
        <fog attach="fog" args={['#000000', 3.0, 8.5]} />
        {/* Single camera controller — no competing systems */}
        <CinematicCamera introState={introState} />
        <LivingNeuralNetwork introState={introState} getScrollProgress={getScrollProgress} />
      </Canvas>
    </div>
  );
}