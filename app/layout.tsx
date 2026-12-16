import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { RecentlyViewedProvider } from '@/components/providers/RecentlyViewedProvider';
import { CartProvider } from '@/components/providers/CartProvider';
import { CartDrawer } from '@/components/cart/CartDrawer';
import N8nChatWidget from '@/components/custom/N8nChatWidget';
import { generateOrganizationSchema, generateWebSiteSchema } from '@/lib/structured-data';
import { JsonLdScript } from '@/lib/json-ld-script';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Tory Skateshop | No se queden sin patinar!',
    template: '%s | Tory Skateshop'
  },
  description: 'Tory Skateshop Colombia. Calzado skate, streetwear y accesorios. Entrega inmediata en Bogotá y Cali, envíos a todo Colombia. ¡No se queden sin patinar!',
  keywords: ['tory skateshop', 'skateshop colombia', 'skate bogota', 'skate cali', 'tenis skate', 'streetwear', 'zapatillas skate'],
  authors: [{ name: 'Tory Skateshop' }],
  icons: {
    icon: '/logo-tory-final.jpg',
    apple: '/logo-tory-final.jpg',
  },
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    url: 'https://toryskateshop.com',
    siteName: 'Tory Skateshop',
    title: 'Tory Skateshop - No se queden sin patinar!',
    description: 'Calzado skate, streetwear y cultura urbana. Entrega inmediata en Bogotá y Cali, envíos a todo Colombia.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationSchema = generateOrganizationSchema();
  const webSiteSchema = generateWebSiteSchema();

  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        {/* Structured Data global para SEO */}
        <JsonLdScript data={organizationSchema} />
        <JsonLdScript data={webSiteSchema} />
      </head>
      <body className="antialiased">
        {/* Skip Link para accesibilidad - permite saltar al contenido principal */}
        <a
          href="#main-content"
          className="skip-link"
        >
          Saltar al contenido principal
        </a>

        <CartProvider>
          <RecentlyViewedProvider>
            {children}
          </RecentlyViewedProvider>
          <CartDrawer />
        </CartProvider>

        {/* Chatbot flotante - esquina inferior derecha */}
        <N8nChatWidget />
      </body>
    </html>
  );
}
