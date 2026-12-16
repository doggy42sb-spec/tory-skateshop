import Link from 'next/link';

/**
 * PÁGINA DE TODOS LOS PRODUCTOS - WooCommerce
 * Muestra TODOS los productos en un grid
 */

import { Metadata } from 'next';

// Función para formatear precio (remover HTML entities)
function formatPrice(price: string | undefined | null): string {
  if (!price) return 'Precio no disponible';
  return price
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .trim();
}

export const metadata: Metadata = {
  title: 'Todos los Productos',
  description: 'Explora el catálogo completo de Tory Skateshop: calzado skate, streetwear y accesorios con envío a todo Colombia.',
};

// Revalidar cada 60 segundos para mantener productos actualizados
export const revalidate = 60;

async function getAllProducts() {
  try {
    const { woocommerceFetch } = await import('@/lib/woocommerce');
    const { getProductsQuery } = await import('@/lib/woocommerce/queries/product');

    const res = await woocommerceFetch<any>({
      query: getProductsQuery,
      variables: {}
    });

    const products = res.body.data.products?.nodes || [];

    // Adaptar a formato simple
    return products.map((product: any) => ({
      id: product.id,
      name: product.name,
      slug: product.slug,
      price: product.price || 'Precio no disponible',
      image: product.image?.sourceUrl || product.image?.url || '/placeholder.jpg',
      shortDescription: product.shortDescription || '',
      stockStatus: product.stockStatus
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export default async function SearchPage() {
  const products = await getAllProducts();

  return (
    <main className="min-h-screen bg-stone-100">
      {/* Header */}
      <div className="bg-white border-b-2 border-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
          <span className="inline-block bg-rose-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white mb-3">
            Tory Skateshop
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold uppercase tracking-tight text-neutral-950 mb-2">
            Todos los Productos
          </h1>
          <p className="text-sm sm:text-base text-zinc-600">
            Explora nuestro catálogo completo de {products.length} productos
          </p>
        </div>
      </div>

      {/* Grid de productos */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {products.length === 0 ? (
          <div className="text-center py-20">
            <h2 className="text-2xl font-bold uppercase text-neutral-950 mb-2">
              No hay productos disponibles
            </h2>
            <p className="text-zinc-600 mb-6">
              Lo sentimos, no encontramos productos en este momento.
            </p>
            <Link
              href="/"
              className="inline-block bg-rose-600 text-white px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-[0.18em] hover:bg-rose-700 transition-colors"
            >
              Volver al inicio
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product: any) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group block bg-white border border-neutral-200 hover:-translate-y-1 hover:border-neutral-950 hover:shadow-[4px_4px_0px_0px_#0a0a0a] transition-all duration-200 overflow-hidden"
              >
                {/* Imagen */}
                <div className="relative aspect-square overflow-hidden bg-neutral-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  {product.stockStatus && (
                    <span className={`absolute left-3 top-3 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                      product.stockStatus === 'IN_STOCK'
                        ? 'bg-neutral-950 text-sky-400'
                        : product.stockStatus === 'OUT_OF_STOCK'
                        ? 'bg-rose-600 text-white'
                        : 'bg-white text-neutral-950 border border-neutral-950'
                    }`}>
                      {product.stockStatus === 'IN_STOCK' && 'Disponible'}
                      {product.stockStatus === 'OUT_OF_STOCK' && 'Agotado'}
                      {product.stockStatus === 'ON_BACKORDER' && 'Bajo pedido'}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-4 border-t border-neutral-100">
                  <h3 className="text-sm font-bold uppercase tracking-tight text-neutral-950 mb-2 line-clamp-2 group-hover:text-rose-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-base text-neutral-900 font-bold">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Footer simple */}
      <div className="bg-white border-t mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">
              ¿Necesitas ayuda?{' '}
              <Link href="/" className="text-gray-900 hover:underline font-medium">
                Contáctanos
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
