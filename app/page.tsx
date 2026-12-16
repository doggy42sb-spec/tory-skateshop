import Link from 'next/link';
import { WooNavbar } from '@/components/layout/navbar/woo-navbar';
import FooterCustom from '@/components/custom/FooterCustom';
import CategorySectionDynamic from '@/components/custom/CategorySectionDynamic';

export const metadata = {
  title: 'Tory Skateshop | No se queden sin patinar!',
  description:
    'Tory Skateshop Colombia. Calzado skate, streetwear y accesorios. Entrega inmediata en Bogotá y Cali, envíos a todo Colombia.',
  keywords: 'tory skateshop, skateshop colombia, tenis skate, streetwear, bogota, cali',
};

// Revalidar cada 60 segundos para mantener productos actualizados
export const revalidate = 60;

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

async function getAllProducts() {
  try {
    const { woocommerceFetch } = await import('@/lib/woocommerce');
    const { getProductsQuery } = await import('@/lib/woocommerce/queries/product');

    const res = await woocommerceFetch<any>({
      query: getProductsQuery,
      variables: {}
    });

    const products = res.body.data.products?.nodes || [];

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

export default async function HomePage() {
  const products = await getAllProducts();
  const { getCollections } = await import('@/lib/woocommerce');
  const collections = await getCollections();

  return (
    <>
      <WooNavbar />
      <main id="main-content" className="min-h-screen bg-stone-100 pt-[108px]">
        {/* Categorías */}
        <CategorySectionDynamic collections={collections} />

        {/* Sección de productos */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="mb-10 flex flex-col gap-4 border-b-2 border-neutral-950 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="inline-block bg-rose-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white">
                Catálogo Tory
              </span>
              <h1 className="mt-3 text-3xl font-bold uppercase tracking-tight text-neutral-950 sm:text-4xl">
                Productos
              </h1>
              <p className="mt-1 text-sm text-zinc-600 sm:text-base">
                {products.length} {products.length === 1 ? 'referencia disponible' : 'referencias disponibles'} · Entrega inmediata en Bogotá y Cali
              </p>
            </div>
            <Link
              href="/search"
              className="inline-flex w-fit items-center gap-2 border-2 border-neutral-950 bg-neutral-950 px-5 py-2.5 text-xs font-bold uppercase tracking-[0.18em] text-white transition-colors hover:border-rose-600 hover:bg-rose-600"
            >
              Ver todo el catálogo →
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="border-2 border-dashed border-neutral-300 bg-white px-6 py-20 text-center">
              <h2 className="text-2xl font-bold uppercase text-neutral-950 mb-2">
                No hay productos disponibles
              </h2>
              <p className="text-zinc-600 mb-6">
                Lo sentimos, no encontramos productos en este momento.
              </p>
              <Link
                href="/search"
                className="inline-block bg-rose-600 text-white px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] hover:bg-rose-700 transition-colors"
              >
                Ver catálogo
              </Link>
            </div>
          ) : (
            <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product: any) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="group block w-[78vw] max-w-[280px] shrink-0 snap-start overflow-hidden border border-neutral-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-neutral-950 hover:shadow-[4px_4px_0px_0px_#0a0a0a] sm:w-auto sm:max-w-none sm:shrink"
                >
                  {/* Imagen */}
                  <div className="relative aspect-square overflow-hidden bg-neutral-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    {product.stockStatus && (
                      <span
                        className={`absolute left-3 top-3 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.14em] ${
                          product.stockStatus === 'IN_STOCK'
                            ? 'bg-neutral-950 text-sky-400'
                            : product.stockStatus === 'OUT_OF_STOCK'
                            ? 'bg-rose-600 text-white'
                            : 'bg-white text-neutral-950 border border-neutral-950'
                        }`}
                      >
                        {product.stockStatus === 'IN_STOCK' && 'Disponible'}
                        {product.stockStatus === 'OUT_OF_STOCK' && 'Agotado'}
                        {product.stockStatus === 'ON_BACKORDER' && 'Bajo pedido'}
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4 border-t border-neutral-100">
                    <h2 className="text-sm font-bold uppercase tracking-tight text-neutral-950 mb-2 line-clamp-2 group-hover:text-rose-600 transition-colors">
                      {product.name}
                    </h2>
                    <p className="text-base font-bold text-neutral-900">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </main>
      <FooterCustom />
    </>
  );
}
