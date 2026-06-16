import Link from "next/link";
import { InfoPageLayout } from "@/components/info/InfoPageLayout";
import { Button } from "@/components/ui/Button";
import { workshops } from "@/lib/data";
import { fr } from "@/lib/content/fr";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

export default function PartnersPage() {
  return (
    <InfoPageLayout title={fr.partners.title} wide>
      <div className="flex flex-col gap-12 w-full">
        <p className="text-medium max-w-[768px]">{fr.partners.intro}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 w-full">
          {workshops.map((workshop, i) => (
            <Link
              key={workshop.id}
              href={`/workshops/${workshop.id}`}
              className="flex flex-col gap-2.5 no-underline text-neutral-darkest hover:opacity-80"
            >
              <PlaceholderImage
                className="h-[240px] w-full"
                src={workshop.image}
                index={i + 1}
                alt={workshop.name}
              />
              <p className="text-medium">{workshop.name}</p>
              <p className="text-tiny text-neutral-light">{workshop.city}</p>
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-divider pt-8 max-w-full lg:max-w-[768px]">
          <h2 className="text-large">{fr.partners.becomePartner}</h2>
          <p className="text-medium">{fr.partners.becomePartnerText}</p>
          <Button variant="link" href="/contact" className="self-start">
            {fr.careers.cta}
          </Button>
        </div>
      </div>
    </InfoPageLayout>
  );
}
