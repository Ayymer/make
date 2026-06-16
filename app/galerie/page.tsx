import { PageShell } from "@/components/layout/PageShell";
import { CommunityGallery } from "@/components/home/CommunityGallery";
import { fr } from "@/lib/content/fr";
import { PAGE_PADDING } from "@/lib/nav";

export default function GaleriePage() {
  return (
    <PageShell>
      <div className={`${PAGE_PADDING} py-12 w-full flex flex-col gap-12`}>
        <div className="border-t border-bistre pt-1.5 w-full">
          <h1 className="text-h3">{fr.galerie.title}</h1>
        </div>
        <p className="text-medium max-w-full lg:max-w-[768px]">{fr.galerie.subtitle}</p>
      </div>
      <CommunityGallery />
      <div className={`${PAGE_PADDING} pb-12`} />
    </PageShell>
  );
}
