import Link from "next/link";
import { fr } from "@/lib/content/fr";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { PAGE_PADDING } from "@/lib/nav";

export function Footer() {
  return (
    <footer className="bg-bistre text-celeste-lighter w-full">
      <div className={`${PAGE_PADDING} pt-12 flex flex-col gap-12`}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="border-t border-celeste-light pt-1.5">
            <p className="text-h3 text-celeste-light">{fr.brand}</p>
          </div>
          <div className="border-t border-celeste-light pt-1.5">
            <div className="flex flex-col sm:flex-row gap-6 sm:gap-1 sm:justify-between">
              <div className="flex flex-col gap-8">
                <div className="flex flex-col gap-1">
                  <p className="text-medium">{fr.footer.email}</p>
                  <p className="text-medium">{fr.footer.phone}</p>
                </div>
                <p className="text-medium">{fr.footer.social}</p>
              </div>
              <div
                className="hidden sm:block size-[200px] lg:size-[388px] shrink-0 rounded-[2px] bg-celeste-light/30"
                aria-hidden
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="border-t border-celeste-light pt-1.5">
            <div className="flex flex-col gap-8 max-w-[504px]">
              <p className="text-medium">{fr.footer.newsletter}</p>
              <div className="flex flex-col gap-3 max-w-[500px]">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Input
                    dark
                    placeholder={fr.footer.emailPlaceholder}
                    className="flex-1"
                  />
                  <Button
                    variant="outline"
                    className="border-[var(--opacity-white-15)] text-neutral-lightest shrink-0"
                  >
                    {fr.footer.subscribe}
                  </Button>
                </div>
                <p className="text-tiny text-white">{fr.footer.privacy}</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[
              { title: fr.footer.shop, links: fr.footer.shopLinks },
              { title: fr.footer.info, links: fr.footer.infoLinks },
              { title: fr.footer.account, links: fr.footer.accountLinks },
            ].map((col) => (
              <div
                key={col.title}
                className="flex flex-col border-t border-celeste-light pt-1.5 gap-1"
              >
                <p className="text-medium">{col.title}</p>
                <div className="flex flex-col gap-1">
                  {col.links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-medium text-celeste-lighter no-underline hover:opacity-70"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-celeste-light py-1.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <p className="text-base">{fr.footer.copyright}</p>
            <Link
              href="/coming-soon?from=Crédits"
              className="text-base underline text-celeste-lighter hover:opacity-70"
            >
              {fr.footer.credits}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
