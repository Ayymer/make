import Link from "next/link";
import { InfoPageLayout } from "@/components/info/InfoPageLayout";
import { fr } from "@/lib/content/fr";

export default function PressPage() {
  return (
    <InfoPageLayout title={fr.press.title}>
      <div className="flex flex-col gap-12">
        <p className="text-medium">{fr.press.intro}</p>

        <div className="flex flex-col gap-2 border-t border-bistre pt-6">
          <p className="text-medium">{fr.press.contactLabel}</p>
          <a
            href={`mailto:${fr.press.contactEmail}`}
            className="text-medium underline hover:opacity-70"
          >
            {fr.press.contactEmail}
          </a>
        </div>

        <div className="flex flex-col gap-8">
          <h2 className="text-large">{fr.press.mentionsTitle}</h2>
          {fr.press.mentions.map((mention) => (
            <div
              key={mention.title}
              className="flex flex-col gap-1 border-t border-neutral-light pt-6"
            >
              <p className="text-tiny text-neutral-light">{mention.outlet} · {mention.date}</p>
              <p className="text-medium">{mention.title}</p>
            </div>
          ))}
        </div>
      </div>
    </InfoPageLayout>
  );
}
