import { notFound } from "next/navigation";
import { PageShell } from "@/components/layout/PageShell";
import { EquipmentList } from "@/components/workshop/EquipmentList";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Button } from "@/components/ui/Button";
import { getWorkshopById } from "@/lib/data";
import { fr } from "@/lib/content/fr";
import { PAGE_PADDING } from "@/lib/nav";

export default async function WorkshopPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ design?: string }>;
}) {
  const { id } = await params;
  const { design: designId } = await searchParams;
  const workshop = getWorkshopById(id);

  if (!workshop) notFound();

  const bookingHref = designId
    ? `/booking?design=${designId}&workshop=${workshop.id}`
    : `/booking?design=beside-table&workshop=${workshop.id}`;

  return (
    <PageShell>
      <div className={`${PAGE_PADDING} py-20 w-full flex flex-col gap-12`}>
        <div className="flex justify-between gap-6 items-start w-full">
          <div className="flex-1 min-w-0 flex flex-col gap-20 py-8">
            <h1 className="text-h5">{workshop.name}</h1>

            <div className="flex gap-12">
              <p className="text-tiny text-neutral-light uppercase shrink-0">
                {fr.workshop.label}
              </p>
              <p className="text-tiny text-neutral-darkest max-w-[333px]">
                {workshop.description}
              </p>
            </div>

            <div className="flex gap-12">
              <p className="text-tiny text-transparent uppercase shrink-0">—</p>
              <div className="flex flex-col gap-3 text-tiny text-neutral-darkest">
                <p>{workshop.address}</p>
                <p>{workshop.phone}</p>
                <a href={`mailto:${workshop.email}`} className="underline">
                  {workshop.email}
                </a>
              </div>
            </div>

            <div className="flex gap-12">
              <p className="text-tiny text-transparent uppercase shrink-0">—</p>
              <div className="text-tiny text-neutral-darkest">
                <p>{fr.workshop.hoursTitle}</p>
                {workshop.hours.map((h) => (
                  <p key={h}>{h}</p>
                ))}
              </div>
            </div>

            <Button variant="primary" href={bookingHref} className="w-full max-w-md">
              {fr.workshop.bookSession}
            </Button>
          </div>

          <PlaceholderImage
            className="w-[694px] h-[742px] shrink-0"
            index={1}
            alt={workshop.name}
          />
        </div>

        <section className="border-t border-neutral-light pt-8 flex gap-16 w-full">
          <div className="shrink-0">
            <h2 className="text-h5 max-w-[400px]">
              {fr.workshop.equipmentTitle}
            </h2>
          </div>
          <div className="flex-1 pt-8">
            <EquipmentList equipment={workshop.equipment} />
          </div>
        </section>

        <PlaceholderImage className="w-full aspect-[2/1]" index={3} alt="Workshop" />

        <div className="flex justify-center">
          <Button variant="primary" href={bookingHref}>
            {fr.workshop.bookSession}
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
