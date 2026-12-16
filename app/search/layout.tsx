import ChildrenWrapper from './children-wrapper';
import { Suspense } from 'react';
import FooterCustom from '@/components/custom/FooterCustom';
import CategorySectionMinimal from '@/components/custom/CategorySectionMinimal';
import { getCollections as getWooCollections } from '@/lib/woocommerce';
import { WooNavbar } from '@/components/layout/navbar/woo-navbar';

async function CategorySectionWrapper() {
  try {
    const collections = await getWooCollections();
    return <CategorySectionMinimal collections={collections} />;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return null;
  }
}

export default function SearchLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <WooNavbar />

      {/* Main container with margin-top for fixed navbar */}
      <div className="bg-stone-100 mt-[108px]">
        <Suspense fallback={<div className="h-24 bg-neutral-950" />}>
          <CategorySectionWrapper />
        </Suspense>

        <div className="mx-auto max-w-screen-2xl px-4 text-black">
          {/* Contenido principal (centrado con max-width) */}
          <main>
            <Suspense fallback={null}>
              <ChildrenWrapper>{children}</ChildrenWrapper>
            </Suspense>
          </main>
        </div>
      </div>

      <FooterCustom />
    </>
  );
}
