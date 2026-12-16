import type { Metadata } from 'next';
import SplashScreen from '@/components/custom/SplashScreen';

export const metadata: Metadata = {
  title: 'Tory Skateshop · Bienvenida',
  description:
    'Tory Skateshop Colombia. Calzado skate, streetwear y cultura urbana. Entrega inmediata en Bogotá y Cali, envíos a todo Colombia. ¡No se queden sin patinar!',
  openGraph: {
    title: 'Tory Skateshop · Bienvenida',
    description:
      'Calzado skate, streetwear y cultura urbana. ¡No se queden sin patinar!',
    type: 'website',
  },
};

export default function BienvenidaPage() {
  return <SplashScreen />;
}
