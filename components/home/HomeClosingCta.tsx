import { Button } from "@/components/ui/Button";
import { fr } from "@/lib/content/fr";
import { PAGE_PADDING } from "@/lib/nav";
import { comingSoonHref } from "@/lib/routes";

export function HomeClosingCta() {
  return (
    <section className={`${PAGE_PADDING} py-12 lg:py-20 w-full`}>
      <div className="w-full border-t border-divider pt-6 flex flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 w-full">
          <div className="flex flex-col gap-4 max-w-[480px]">
            <p className="font-light-label text-medium text-bistre-light">
              {fr.home.proCtaTag}
            </p>
            <h2 className="text-h5">{fr.home.proCtaTitle}</h2>
            <p className="text-medium text-neutral-darkest">{fr.home.proCtaText}</p>
            <Button variant="outline" href="/contact" className="self-start mt-2">
              {fr.home.proCtaButton}
            </Button>
          </div>

          <div className="flex flex-col gap-4 max-w-[480px]">
            <p className="font-light-label text-medium text-bistre-light">
              {fr.home.contributeCtaTag}
            </p>
            <h2 className="text-h5">{fr.home.contributeCtaTitle}</h2>
            <p className="text-medium text-neutral-darkest">
              {fr.home.contributeCtaText}
            </p>
            <Button
              variant="link"
              href={comingSoonHref("Contribuer")}
              className="self-start mt-2 text-medium"
            >
              {fr.home.contribute}
            </Button>
          </div>
        </div>

        <blockquote
          className="border-t border-divider pt-6 flex flex-col gap-3 max-w-[640px]"
        >
          <p className="text-medium text-neutral-darkest">
            {fr.home.testimonyQuote}
          </p>
          <footer className="text-tiny text-bistre-light">
            {fr.home.testimonyAuthor}
          </footer>
        </blockquote>
      </div>
    </section>
  );
}
