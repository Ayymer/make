"use client";

import { useEffect, useState } from "react";
import { PageShell } from "@/components/layout/PageShell";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { Button } from "@/components/ui/Button";
import { getRegisteredDesigns } from "@/lib/store/booking";
import { getDesignById, getWorkshopById } from "@/lib/data";
import { fr } from "@/lib/content";
import { PAGE_PADDING } from "@/lib/nav";
import type { RegisteredDesign } from "@/lib/types";

export default function AccountPage() {
  const [registered, setRegistered] = useState<RegisteredDesign[]>([]);

  useEffect(() => {
    setRegistered(getRegisteredDesigns());
  }, []);

  return (
    <PageShell>
      <div className={`${PAGE_PADDING} py-12 lg:py-20 w-full flex flex-col gap-12 lg:gap-16`}>
        <div className="border-t border-bistre pt-1.5 w-full">
          <h1 className="text-h3">{fr.account.title}</h1>
        </div>

        {registered.length === 0 ? (
          <div className="flex flex-col gap-6">
            <p className="text-medium">{fr.account.noDesigns}</p>
            <Button variant="outline" href="/catalogue">
              {fr.home.heroCta}
            </Button>
          </div>
        ) : (
          <div className="flex flex-col gap-12">
            <h2 className="text-h5">{fr.account.myDesigns}</h2>
            {registered.map((entry) => {
              const design = getDesignById(entry.designId);
              const workshop = getWorkshopById(entry.workshopId);
              if (!design || !workshop) return null;

              return (
                <div
                  key={entry.bookingId}
                  className="border border-[var(--opacity-neutral-15)] rounded-[2px] p-6 lg:p-8 flex flex-col sm:flex-row gap-6 lg:gap-8 bg-celeste-lighter"
                >
                  <PlaceholderImage
                    className="w-full sm:w-[200px] h-[200px] shrink-0"
                    src={design.images[0]}
                    index={0}
                    alt={design.name}
                  />
                  <div className="flex flex-col gap-4 flex-1">
                    <h3 className="text-large">{design.name}</h3>
                    <p className="text-medium text-neutral-light">
                      {fr.account.sessionInfo} — {workshop.name}, {workshop.city}
                    </p>
                    <p className="text-medium">{design.description.slice(0, 200)}…</p>
                    <div className="flex flex-col gap-2 mt-4">
                      <p className="text-tagline">{fr.account.instructions}</p>
                      <p className="text-tiny text-neutral-light">
                        {design.materials}. {fr.account.machinesLabel}: {design.machines}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      href="/files/instructions-exemple.txt"
                      className="mt-4 self-start"
                    >
                      {fr.account.downloadFiles}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <Button variant="link" href="/catalogue" className="text-medium">
          {fr.home.explore}
        </Button>
      </div>
    </PageShell>
  );
}
