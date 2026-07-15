import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-outfit',
});

export const metadata: Metadata = {
  title: 'IINTELIPROX | AI Automation & Digital Growth Partner',
  description: 'IINTELIPROX builds intelligent systems, AI automation, custom software, and marketing funnels to accelerate business growth. Experience intelligence in motion.',
  keywords: ['AI Automation', 'Digital Growth', 'Custom AI', 'Web Development', 'Chatbots', 'CRM Integration', 'Marketing Automation'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "iinteliprox",
    "url": "https://inteliprox.com",
    "logo": "https://inteliprox.com/logo.png",
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": "+91-63929-79131",
        "contactType": "customer service",
        "areaServed": "IN",
        "availableLanguage": ["en", "hi"]
      },
      {
        "@type": "ContactPoint",
        "telephone": "+91-86048-13888",
        "contactType": "technical support",
        "areaServed": "IN",
        "availableLanguage": ["en", "hi"]
      }
    ],
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Hazratganj",
      "addressLocality": "Lucknow",
      "addressRegion": "Uttar Pradesh",
      "addressCountry": "IN"
    },
    "email": "gauravwork9991@gmail.com"
  };

  return (
    <html lang="en" className={`${outfit.variable} scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
        />
      </head>
      <body className="font-sans antialiased bg-black text-white selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}