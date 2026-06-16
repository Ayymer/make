import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { ImageGallery } from "@/components/product/ImageGallery";
import { ProductTabs } from "@/components/product/ProductTabs";
import { WorkshopPicker } from "@/components/product/WorkshopPicker";
import { ProductCard } from "@/components/catalogue/ProductCard";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import {
  getDesignById,
  designs,
  workshops,
} from "@/lib/data";
import { fr } from "@/lib/content/fr";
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

  return (
    <PageShell>
      <div className={`${PAGE_PADDING} py-20 w-full flex flex-col gap-12`}>
        <div className="flex justify-between gap-6 items-start w-full">
          <ImageGallery count={design.images.length} />
          <div className="flex-1 min-w-0 flex flex-col gap-20">
            <div className="flex flex-col gap-12 py-8">
              <h1 className="text-h5">{design.name}</h1>
              <ProductTabs
                description={design.description}
                materials={design.materials}
                machines={design.machines}
              />
            </div>
            <WorkshopPicker workshops={workshops} designId={design.id} />
          </div>
        </div>

        <PlaceholderImage className="w-full aspect-[2/1]" index={2} alt="Detail" />

        <section className="flex flex-col gap-12">
          <h2 className="text-h2">{fr.product.relatedTitle}</h2>
          <div className="flex gap-6">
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
