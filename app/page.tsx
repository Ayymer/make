import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { HeroLoop } from "@/components/home/HeroLoop";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CommunityGallery } from "@/components/home/CommunityGallery";
import { designs } from "@/lib/data";
import { fr } from "@/lib/content/fr";
import { PAGE_PADDING } from "@/lib/nav";
import { comingSoonHref } from "@/lib/routes";

export default function HomePage() {
  const featured = designs.slice(0, 3);

  return (
    <PageShell headerOverlay>
      {/* Hero */}
      <section className="relative h-[766px] flex flex-col justify-end pb-[112px]">
        <HeroLoop />
        <div className="absolute inset-0 bg-bistre/30 pointer-events-none" />
        <div className={`relative z-10 ${PAGE_PADDING} w-full flex flex-col gap-6 items-start`}>
          <h1 className="text-h2 text-white whitespace-pre-line max-w-[768px]">
            {fr.home.heroTitle}
          </h1>
          <Button variant="ghost" href="/catalogue" className="text-bistre-lightest">
            <span>→</span>
            {fr.home.heroCta}
          </Button>
        </div>
      </section>

      {/* Manifesto */}
      <section className={`${PAGE_PADDING} border-b border-neutral-light py-[112px] flex justify-center`}>
        <div className="max-w-[768px] w-full flex flex-col gap-6 items-start text-left">
          <p className="text-h5">{fr.home.manifesto}</p>
          <Link
            href="/a-propos"
            className="font-light-label text-medium flex items-center gap-3 hover:opacity-80 no-underline"
          >
            <span>→</span>
            <span className="underline">{fr.home.moreAbout}</span>
          </Link>
        </div>
      </section>

      {/* Nouveautés */}
      <section className={`${PAGE_PADDING} py-20 w-full flex flex-col gap-12`}>
        <div className="w-full flex flex-col gap-12">
          <div className="flex flex-col gap-6">
            <h2 className="text-h2">{fr.home.newItemsTitle}</h2>
            <p className="text-medium">{fr.home.newItemsSubtitle}</p>
          </div>
          <div className="flex gap-6 w-full">
            {featured.map((d, i) => (
              <Link
                key={d.id}
                href={`/designs/${d.id}`}
                className="flex flex-col gap-2.5 no-underline text-neutral-darkest hover:opacity-80 flex-1 first:flex-[1.2]"
              >
                <PlaceholderImage
                  className={i === 0 ? "h-[388px] w-full" : "size-[388px]"}
                  index={i}
                  alt={d.name}
                />
                <p className="text-medium">{d.name}</p>
              </Link>
            ))}
          </div>
        </div>
        <Button variant="outline-dark" href="/catalogue" className="self-start">
          {fr.home.heroCta}
        </Button>
      </section>

      <HowItWorks />

      <CommunityGallery preview />

      {/* CTA */}
      <section className={`${PAGE_PADDING} py-[112px] w-full flex flex-col gap-20`}>
        <div className="max-w-[768px] w-full flex flex-col gap-8 items-center mx-auto text-center">
          <div className="flex flex-col gap-6">
            <h2 className="text-h2">{fr.home.ctaTitle}</h2>
            <p className="text-medium">{fr.home.ctaSubtitle}</p>
          </div>
          <div className="flex gap-4">
            <Button variant="primary" href={comingSoonHref("Contribuer")}>
              {fr.home.contribute}
            </Button>
            <Button variant="outline" href="/catalogue">{fr.home.browse}</Button>
          </div>
        </div>
        <PlaceholderImage className="w-full aspect-[1280/738]" index={4} alt="CTA" />
      </section>
    </PageShell>
  );
}
