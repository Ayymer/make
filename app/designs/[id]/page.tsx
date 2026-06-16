import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { DesignStudioBanner } from "@/components/product/DesignStudioBanner";
import { ProductCommunityGallery } from "@/components/product/ProductCommunityGallery";
import { ProductScrollSection } from "@/components/product/ProductScrollSection";
import { ProductTabs, ProductDifficultyBadge } from "@/components/product/ProductTabs";
import { WorkshopPicker } from "@/components/product/WorkshopPicker";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import {
  getDesignById,
  designs,
  workshops,
  getCommunityItemsForDesign,
} from "@/lib/data";
import { fr } from "@/lib/content/fr";
import { getProductBreadcrumbs } from "@/lib/product-breadcrumbs";
import { PAGE_PADDING } from "@/lib/nav";

export default async function DesignPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const design = getDesignById(id);

  if (!design) notFound();

  const related = designs.filter((d) => d.id !== id).slice(0, 3);
  const communityItems = getCommunityItemsForDesign(design.id);

  return (
    <PageShell>
      <div className={`${PAGE_PADDING} py-12 lg:py-20 w-full flex flex-col gap-12`}>
        <ProductScrollSection imageCount={design.images.length}>
          <div className="flex flex-col gap-12 py-8 pb-12">
            <Breadcrumb items={getProductBreadcrumbs(design)} />
            <div className="flex flex-col gap-2">
              <h1 className="text-h5">{design.name}</h1>
              <ProductDifficultyBadge difficulty={design.difficulty} />
            </div>
            <ProductTabs
              description={design.description}
              materials={design.materials}
              machines={design.machines}
              machinesOptional={design.machinesOptional}
              dimensions={design.dimensions}
              estimatedTime={design.estimatedTime}
              filesIncluded={design.filesIncluded}
            />
          </div>
          <div className="border-t border-divider pt-6 w-full">
            <WorkshopPicker workshops={workshops} designId={design.id} />
          </div>
        </ProductScrollSection>

        <DesignStudioBanner studio={design.studio} />

        <ProductCommunityGallery items={communityItems} />

        <section className="flex flex-col gap-12">
          <h2 className="text-h2">{fr.product.relatedTitle}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:gap-6 gap-6">
            {related.map((d, i) => (
              <div key={d.id} className="flex-1 min-w-0">
                <ProductCard design={d} index={i + 3} className="w-full" />
              </div>
            ))}
          </div>
          <Button variant="outline" href="/catalogue">{fr.home.explore}</Button>
        </section>
      </div>
    </PageShell>
  );
}
