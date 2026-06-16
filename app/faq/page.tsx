import { InfoPageLayout } from "@/components/info/InfoPageLayout";
import { fr } from "@/lib/content/fr";

export default function FaqPage() {
  return (
    <InfoPageLayout title={fr.faq.title}>
      <div className="flex flex-col">
        {fr.faq.items.map((item, i) => (
          <div
            key={item.q}
            className="flex flex-col gap-3 border-t border-bistre pt-6 pb-6 first:pt-1.5"
          >
            <h2 className="text-medium">{item.q}</h2>
            <p className="text-medium text-neutral-light">{item.a}</p>
          </div>
        ))}
      </div>
    </InfoPageLayout>
  );
}
