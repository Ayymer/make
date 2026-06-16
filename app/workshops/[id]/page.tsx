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
      <div className={`${PAGE_PADDING} py-12 lg:py-20 w-full flex flex-col gap-12`}>
        <div className="flex flex-col lg:flex-row justify-between gap-8 lg:gap-6 items-start lg:items-center w-full">
          <div className="flex-1 min-w-0 flex flex-col gap-12 lg:gap-20 py-4 lg:py-8 order-2 lg:order-1">
            <h1 className="text-h5">{workshop.name}</h1>

            <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-4 sm:gap-12 items-center">
              <p className="font-light-label text-medium text-bistre-light sm:text-center">
                {fr.workshop.label}
              </p>
              <p className="text-medium text-neutral-darkest max-w-full lg:max-w-[333px]">
                {workshop.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-4 sm:gap-12 items-center">
              <p
                className="hidden sm:block font-light-label text-medium text-transparent sm:text-center"
                aria-hidden
              >
                —
              </p>
              <div className="flex flex-col gap-3 text-medium text-neutral-darkest">
                <p>{workshop.address}</p>
                <p>{workshop.phone}</p>
                <a href={`mailto:${workshop.email}`} className="underline">
                  {workshop.email}
                </a>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-[96px_1fr] gap-4 sm:gap-12 items-center">
              <p
                className="hidden sm:block font-light-label text-medium text-transparent sm:text-center"
                aria-hidden
              >
                —
              </p>
              <div className="text-medium text-neutral-darkest">
                <p>{fr.workshop.hoursTitle}</p>
                {workshop.hours.map((h) => (
                  <p key={h}>{h}</p>
                ))}
              </div>
            </div>

            <Button variant="primary" href={bookingHref} className="w-full lg:max-w-md">
              {fr.workshop.bookSession}
            </Button>
          </div>

          <PlaceholderImage
            className="w-full lg:w-[694px] aspect-[4/5] lg:aspect-auto lg:h-[742px] shrink-0 order-1 lg:order-2"
            src={workshop.image}
            index={1}
            alt={workshop.name}
          />
        </div>

        <section className="border-t border-divider pt-8 flex flex-col lg:flex-row gap-8 lg:gap-16 w-full items-start lg:items-center">
          <div className="shrink-0 lg:w-[400px]">
            <h2 className="text-h5 max-w-full lg:max-w-[400px]">
              {fr.workshop.equipmentTitle}
            </h2>
          </div>
          <div className="flex-1 min-w-0">
            <EquipmentList equipment={workshop.equipment} />
          </div>
        </section>

        <PlaceholderImage className="w-full aspect-[2/1]" src="/images/workshops/makers-lyon.jpg" index={3} alt="Workshop" />

        <div className="flex justify-center">
          <Button variant="primary" href={bookingHref}>
            {fr.workshop.bookSession}
          </Button>
        </div>
      </div>
    </PageShell>
  );
}
