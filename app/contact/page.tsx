"use client";

import { InfoPageLayout } from "@/components/info/InfoPageLayout";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { fr } from "@/lib/content/fr";

export default function ContactPage() {
  return (
    <InfoPageLayout title={fr.contact.title}>
      <div className="flex flex-col gap-12">
        <p className="text-medium">{fr.contact.intro}</p>

        <div className="flex flex-col gap-2 border-t border-bistre pt-6">
          <a href={`mailto:${fr.contact.email}`} className="text-medium hover:opacity-70">
            {fr.contact.email}
          </a>
          <p className="text-medium">{fr.contact.phone}</p>
          <p className="text-medium text-neutral-light">{fr.contact.address}</p>
        </div>

        <form className="flex flex-col gap-6 max-w-[500px]" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col gap-2">
            <label className="text-tiny text-neutral-light">{fr.contact.formName}</label>
            <Input placeholder={fr.contact.formName} />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-tiny text-neutral-light">{fr.contact.formEmail}</label>
            <Input placeholder={fr.contact.formEmail} />
          </div>
          <div className="flex flex-col gap-2">
            <label className="text-tiny text-neutral-light">{fr.contact.formMessage}</label>
            <Input placeholder={fr.contact.formMessage} />
          </div>
          <Button variant="primary" type="submit">{fr.contact.formSubmit}</Button>
          <p className="text-tiny text-neutral-light">{fr.contact.formNote}</p>
        </form>
      </div>
    </InfoPageLayout>
  );
}
