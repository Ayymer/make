import { fr } from "@/lib/content/fr";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { PAGE_PADDING } from "@/lib/nav";

const steps = [
  {
    num: "1.",
    title: fr.home.step1Title,
    text: fr.home.step1Text,
    imageIndex: 1,
  },
  {
    num: "2.",
    title: fr.home.step2Title,
    text: fr.home.step2Text,
    imageIndex: 2,
  },
  {
    num: "3.",
    title: fr.home.step3Title,
    text: fr.home.step3Text,
    imageIndex: 3,
  },
];

const tableHeaderLabel =
  "font-light-label text-tiny text-bistre lowercase";

export function HowItWorks() {
  return (
    <section className={`${PAGE_PADDING} pb-12 w-full`}>
      <div className="w-full border-t border-divider pt-1.5 flex flex-col gap-16">
        <div className="w-full flex flex-col gap-2.5">
          <p className="font-light-label text-medium">{fr.home.howItWorksTag}</p>
          <h2 className="text-h5 whitespace-pre-line">{fr.home.howItWorksTitle}</h2>
        </div>

        <div className="w-full flex flex-col">
        {steps.map((step) => (
          <div key={step.num} className="flex flex-col w-full">
            <div className="flex w-full gap-3 border-b border-black">
              <div className="w-[80px] shrink-0 py-1.5">
                <p className={tableHeaderLabel}>{step.num}</p>
              </div>

              <div className="flex flex-1 min-w-0">
                <div className="flex-1 min-w-0 py-1.5">
                  <p className={tableHeaderLabel}>étapes</p>
                </div>
                <div className="flex-1 min-w-0 py-1.5">
                  <p className={tableHeaderLabel}>details</p>
                </div>
              </div>

              <div className="w-[350px] shrink-0 py-1.5" aria-hidden />
            </div>

            <div className="flex w-full gap-3">
              <div className="w-[80px] shrink-0" />

              <div className="flex flex-1 min-w-0">
                <div className="flex-1 min-w-0 pt-2.5">
                  <p className="text-h5">{step.title}</p>
                </div>
                <div className="flex-1 min-w-0 pt-2.5">
                  <p className="text-medium pr-8">{step.text}</p>
                </div>
              </div>

              <div className="w-[350px] shrink-0 pt-2.5">
                <PlaceholderImage
                  className="w-[350px] h-[302px]"
                  index={step.imageIndex}
                  alt={step.title}
                />
              </div>
            </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}
