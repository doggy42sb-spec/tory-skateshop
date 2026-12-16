'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Facebook, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { newsletterSchema } from '@/lib/validations/forms';
import { toast } from 'sonner';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validación con Zod
    const result = newsletterSchema.safeParse({ email });

    if (!result.success) {
      const errorMessage = result.error.issues[0]?.message || 'Error de validación';
      toast.error(errorMessage);
      return;
    }

    setIsSubmitting(true);

    // TODO: Integrar con servicio de email marketing
    setTimeout(() => {
      setIsSubmitting(false);
      toast.success('¡Gracias por suscribirte!');
      setEmail('');
    }, 1200);
  };

  return (
    <footer className="bg-neutral-950 text-white border-t-4 border-rose-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand & Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-16 w-16 flex-none overflow-hidden rounded-full bg-white ring-2 ring-white/90 shadow-md">
                <Image
                  src="/logo-tory-final.jpg"
                  alt="Tory Skateshop"
                  fill
                  sizes="64px"
                  className="object-cover scale-105"
                />
              </div>
              <div>
                <h3 className="font-belleza text-2xl font-bold uppercase tracking-tight text-white leading-tight">
                  Tory Skateshop
                </h3>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-sky-400">
                  No se queden sin patinar!
                </p>
              </div>
            </div>
            <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
              Calzado skate, streetwear y cultura urbana. Entrega inmediata en Bogotá y Cali, y envíos a todo Colombia.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/toryskateshop"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook de Tory Skateshop"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-zinc-300 hover:border-rose-500 hover:bg-rose-600 hover:text-white transition-colors duration-200"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/c/573125225009"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Catálogo de WhatsApp de Tory Skateshop"
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-white/15 text-zinc-300 hover:border-sky-400 hover:bg-sky-400 hover:text-neutral-950 transition-colors duration-200"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Menú Inferior */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.18em] mb-6 text-rose-500">Tienda</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="text-zinc-400 hover:text-white transition-colors duration-200">Inicio</Link></li>
              <li><Link href="/search" className="text-zinc-400 hover:text-white transition-colors duration-200">Catálogo completo</Link></li>
              <li><Link href="/cart" className="text-zinc-400 hover:text-white transition-colors duration-200">Carrito</Link></li>
              <li><Link href="/terminos-del-servicio" className="text-zinc-400 hover:text-white transition-colors duration-200">Términos del servicio</Link></li>
            </ul>
          </div>

          {/* Nuestras Políticas */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.18em] mb-6 text-rose-500">Políticas</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/politica-proteccion-datos" className="text-zinc-400 hover:text-white transition-colors duration-200">Protección de datos</Link></li>
              <li><Link href="/politica-reembolso" className="text-zinc-400 hover:text-white transition-colors duration-200">Política de reembolso</Link></li>
              <li><Link href="/politica-envios" className="text-zinc-400 hover:text-white transition-colors duration-200">Política de envíos</Link></li>
              <li><Link href="/terminos-y-condiciones" className="text-zinc-400 hover:text-white transition-colors duration-200">Términos y condiciones</Link></li>
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-[0.18em] mb-6 text-rose-500">Drops y Contacto</h4>
            <p className="text-zinc-400 text-sm mb-4">
              Suscríbete y entérate primero de nuevos drops, tallas y promociones.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mb-6">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Tu correo"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2 bg-neutral-900 text-white text-sm rounded-sm border border-white/15 focus:outline-none focus:ring-2 focus:ring-rose-500 disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-rose-600 text-white text-xs font-bold uppercase tracking-[0.16em] rounded-sm hover:bg-rose-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
                >
                  {isSubmitting ? '...' : 'Unirme'}
                </button>
              </div>
            </form>
            <div className="space-y-3 text-sm">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-sky-400 flex-shrink-0" />
                <a
                  href="https://wa.me/573125225009"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-white transition-colors duration-200"
                >
                  +57 312 522 5009
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-sky-400 flex-shrink-0" />
                <a href="mailto:info@toryskateshop.com" className="text-zinc-300 hover:text-white transition-colors duration-200">
                  info@toryskateshop.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-sky-400 flex-shrink-0" />
                <span className="text-zinc-300">Bogotá y Cali · Envíos a todo Colombia</span>
              </div>
            </div>
          </div>
        </div>

        <hr className="border-white/10 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
            <p className="text-zinc-400 text-sm">
              © {new Date().getFullYear()} Tory Skateshop. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6">
              <span className="text-zinc-400 text-sm">
                Colombia (COP $)
              </span>
            </div>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
            No se queden sin patinar
          </p>
        </div>
      </div>
    </footer>
  );
}
