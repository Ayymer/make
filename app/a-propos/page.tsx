import { InfoPageLayout } from "@/components/info/InfoPageLayout";
import { Button } from "@/components/ui/Button";
import { fr } from "@/lib/content/fr";

export default function AboutPage() {
  return (
    <InfoPageLayout title={fr.about.title}>
      <div className="flex flex-col gap-12">
        <p className="text-h5">{fr.about.intro}</p>

        <div className="flex flex-col gap-6">
          <h2 className="text-large">{fr.about.missionTitle}</h2>
          <p className="text-medium">{fr.about.mission}</p>
        </div>

        <div className="flex flex-col gap-8">
          <h2 className="text-large">{fr.about.valuesTitle}</h2>
          <div className="flex flex-col gap-8">
            {fr.about.values.map((value) => (
              <div key={value.title} className="flex flex-col gap-2 border-t border-neutral-light pt-6">
                <h3 className="text-medium font-medium">{value.title}</h3>
                <p className="text-medium text-neutral-light">{value.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-large">{fr.about.whyTitle}</h2>
          <p className="text-medium">{fr.about.why}</p>
        </div>

        <Button variant="outline-dark" href="/catalogue" className="self-start">
          <span>→</span>
          {fr.about.cta}
        </Button>
      </div>
    </InfoPageLayout>
  );
}
