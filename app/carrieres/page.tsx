import { InfoPageLayout } from "@/components/info/InfoPageLayout";
import { Button } from "@/components/ui/Button";
import { fr } from "@/lib/content/fr";

export default function CareersPage() {
  return (
    <InfoPageLayout title={fr.careers.title}>
      <div className="flex flex-col gap-12">
        <p className="text-medium">{fr.careers.intro}</p>

        <div className="flex flex-col gap-8">
          <h2 className="text-large">{fr.careers.rolesTitle}</h2>
          {fr.careers.roles.map((role) => (
            <div
              key={role.title}
              className="flex flex-col gap-2 border-t border-bistre pt-6"
            >
              <div className="flex items-baseline gap-4">
                <h3 className="text-medium">{role.title}</h3>
                <span className="text-tiny text-neutral-light">{role.type}</span>
              </div>
              <p className="text-medium text-neutral-light">{role.text}</p>
            </div>
          ))}
        </div>

        <Button variant="outline-dark" href="/contact" className="self-start">
          <span>→</span>
          {fr.careers.cta}
        </Button>
      </div>
    </InfoPageLayout>
  );
}
