import { PageShell } from "@/components/layout/PageShell";
import { BookingStepper } from "@/components/booking/BookingStepper";

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ design?: string; workshop?: string }>;
}) {
  const { design, workshop } = await searchParams;

  if (!design || !workshop) {
    return (
      <PageShell>
        <p className="p-16 text-medium">
          Paramètres manquants. Retournez à un produit pour réserver une séance.
        </p>
      </PageShell>
    );
  }

  return (
    <PageShell noFooter>
      <BookingStepper designId={design} workshopId={workshop} />
    </PageShell>
  );
}
