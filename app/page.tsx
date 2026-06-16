import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { HeroLoop } from "@/components/home/HeroLoop";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CommunityGallery } from "@/components/home/CommunityGallery";
import { HomeClosingCta } from "@/components/home/HomeClosingCta";
import { designs } from "@/lib/data";
import { fr } from "@/lib/content/fr";
import { PAGE_PADDING } from "@/lib/nav";

export default function HomePage() {
  const featured = designs.slice(0, 3);

  return (
    <PageShell headerOverlay>
      {/* Hero */}
      <section className="relative min-h-[480px] h-[60vh] lg:h-[766px] flex flex-col justify-end pb-16 lg:pb-[112px]">
        <HeroLoop />
        <div className="absolute inset-0 bg-bistre/30 pointer-events-none" />
        <div className={`relative z-10 ${PAGE_PADDING} w-full flex flex-col gap-6 items-start`}>
          <h1 className="text-h2 text-white whitespace-pre-line max-w-full lg:max-w-[768px]">
            {fr.home.heroTitle}
          </h1>
          <Button variant="link" href="/catalogue" className="text-bistre-lightest">
            {fr.home.heroCta}
          </Button>
        </div>
      </section>

      {/* Manifesto */}
      <section className={`${PAGE_PADDING} py-16 lg:py-[112px] flex justify-center`}>
        <div className="max-w-[768px] w-full flex flex-col gap-6 items-start text-left">
          <p className="text-h5">{fr.home.manifesto}</p>
          <Button
            variant="link"
            href="/a-propos"
            className="font-light-label text-medium"
          >
            {fr.home.moreAbout}
          </Button>
        </div>
      </section>

      {/* Nouveautés */}
      <section className={`${PAGE_PADDING} pb-12 lg:pb-20 w-full`}>
        <div className="border-t border-divider pt-6 w-full flex flex-col gap-12">
          <div className="flex flex-col gap-6">
            <h2 className="text-h2">{fr.home.newItemsTitle}</h2>
            <p className="text-medium">{fr.home.newItemsSubtitle}</p>
          </div>
          <div className="grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] gap-6 items-start">
            {featured.map((d, i) => (
              <Link
                key={d.id}
                href={`/designs/${d.id}`}
                className="flex flex-col gap-2.5 min-w-0 no-underline text-neutral-darkest hover:opacity-80"
              >
            <PlaceholderImage
              className="w-full h-[280px] sm:h-[320px] lg:h-[388px]"
              src={d.images[0]}
              index={i}
              alt={d.name}
            />
                <p className="text-medium">{d.name}</p>
              </Link>
            ))}
          </div>
          <Button variant="link" href="/catalogue" className="self-start text-medium">
            {fr.home.heroCta}
          </Button>
        </div>
      </section>

      <HowItWorks />

      <CommunityGallery preview />

      <HomeClosingCta />
    </PageShell>
  );
}
