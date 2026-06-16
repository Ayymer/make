import Link from "next/link";
import { PageShell } from "@/components/layout/PageShell";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { fr } from "@/lib/content/fr";

export default async function ComingSoonPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;

  return (
    <PageShell>
      <PageContainer className="py-32 flex flex-col gap-8 items-start">
        <h1 className="text-h3">Bientôt disponible</h1>
        <p className="text-medium max-w-[560px]">
          {from
            ? `La page « ${from} » est en cours de conception.`
            : "Cette section arrive bientôt."}
        </p>
        <Button variant="outline" href="/catalogue">
          {fr.home.heroCta}
        </Button>
        <Link href="/" className="text-medium underline">
          Retour à l&apos;accueil
        </Link>
      </PageContainer>
    </PageShell>
  );
}
