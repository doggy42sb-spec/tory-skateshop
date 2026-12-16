import Link from 'next/link';
import { notFound } from 'next/navigation';

/**
 * PÁGINA DE CATEGORÍA - WooCommerce
 */

import {
  getProducts as getWooProducts,
  getCollections as getWooCollections
} from '@/lib/woocommerce';

import { Metadata } from 'next';

// Revalidar cada 60 segundos para mantener productos actualizados
export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const { collection } = await params;

  const collections = await getWooCollections();
  const category = collections.find((c: any) => c.slug === collection || c.handle === collection);

  if (!category) {
    return {
      title: 'Categoría no encontrada',
    };
  }

  return {
    title: category.title || category.name,
    description: category.description || `Productos de ${category.title || category.name}`,
  };
}

export default async function CategoryPage(props: {
  params: Promise<{ collection: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { collection } = await props.params;
  const searchParams = await props.searchParams;

  // Obtener categoría actual
  const collections = await getWooCollections();
  const category = collections.find((c: any) => c.slug === collection || c.handle === collection);

  if (!category) {
    notFound();
  }

  // Obtener productos de esta categoría usando query específico
  const { woocommerceFetch } = await import('@/lib/woocommerce');
  const { getProductsByCategoryQuery } = await import('@/lib/woocommerce/queries/product');

  let products: any[] = [];
  try {
    const res = await woocommerceFetch<any>({
      query: getProductsByCategoryQuery,
      variables: { category: collection }
    });
    products = res.body.data.products?.nodes || [];
  } catch (error) {
    console.error('Error fetching products by category:', error);
    // Fallback a todos los productos si falla
    products = await getWooProducts({});
  }

  // Adaptar productos al formato simple
  const adaptedProducts = products.map((product: any) => ({
    id: product.id,
    name: product.name || 'Sin nombre',
    slug: product.slug,
    price: product.price || 'Precio no disponible',
    image: product.image?.sourceUrl || product.image?.url || '/placeholder.jpg',
    stockStatus: product.stockStatus
  }));

  return (
    <main className="min-h-screen bg-stone-100">
      {/* Breadcrumb simple */}
      <nav className="bg-white border-b border-neutral-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <ol className="flex items-center space-x-2 text-xs uppercase tracking-wider">
            <li>
              <Link href="/" className="text-zinc-500 hover:text-rose-600">
                Inicio
              </Link>
            </li>
            <li className="text-zinc-300">›</li>
            <li>
              <Link href="/search" className="text-zinc-500 hover:text-rose-600">
                Categorías
              </Link>
            </li>
            <li className="text-zinc-300">›</li>
            <li className="text-neutral-950 font-bold">{category.title || category.name}</li>
          </ol>
        </div>
      </nav>

      {/* Header de categoría */}
      <div className="bg-white border-b-2 border-neutral-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <span className="inline-block bg-rose-600 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.22em] text-white mb-3">
            Categoría
          </span>
          <h1 className="text-3xl font-bold uppercase tracking-tight text-neutral-950">
            {category.title || category.name}
          </h1>
          {category.description && (
            <p className="mt-2 text-base text-zinc-600">
              {category.description}
            </p>
          )}
          <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            {adaptedProducts.length} {adaptedProducts.length === 1 ? 'producto' : 'productos'}
          </p>
        </div>
      </div>

      {/* Grid de productos */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {adaptedProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-xl text-zinc-500">No se encontraron productos en esta categoría.</p>
            <Link
              href="/search"
              className="mt-4 inline-block text-rose-600 hover:text-rose-700 font-bold uppercase text-xs tracking-wider"
            >
              ← Ver otras categorías
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {adaptedProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group block bg-white border border-neutral-200 hover:-translate-y-1 hover:border-neutral-950 hover:shadow-[4px_4px_0px_0px_#0a0a0a] transition-all duration-200 overflow-hidden"
              >
                {/* Imagen */}
                <div className="relative aspect-square overflow-hidden bg-neutral-100">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-neutral-200 text-zinc-400">
                      Sin imagen
                    </div>
                  )}
                </div>

                {/* Info */}
                <div className="p-4 border-t border-neutral-100">
                  <h3 className="text-sm font-bold uppercase tracking-tight text-neutral-950 mb-2 line-clamp-2 group-hover:text-rose-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-base text-neutral-900 font-bold">
                    {product.price}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
