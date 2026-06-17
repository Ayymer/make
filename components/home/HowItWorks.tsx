import { fr } from "@/lib/content";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";
import { PAGE_PADDING } from "@/lib/nav";

const steps = [
  {
    num: "1.",
    title: fr.home.step1Title,
    text: fr.home.step1Text,
    image: "/images/people/formation.jpg",
  },
  {
    num: "2.",
    title: fr.home.step2Title,
    text: fr.home.step2Text,
    image: "/images/people/workshop-scene.jpg",
  },
  {
    num: "3.",
    title: fr.home.step3Title,
    text: fr.home.step3Text,
    image: "/images/people/furniture-assembly.jpg",
  },
];

const tableHeaderLabel =
  "font-light-label text-tiny text-bistre lowercase";

export function HowItWorks() {
  return (
    <section className={`${PAGE_PADDING} pb-12 w-full`}>
      <div className="w-full border-t border-divider pt-1.5 flex flex-col gap-12 lg:gap-16">
        <div className="w-full flex flex-col gap-2.5">
          <p className="font-light-label text-medium">{fr.home.howItWorksTag}</p>
          <h2 className="text-h5 whitespace-pre-line">{fr.home.howItWorksTitle}</h2>
        </div>

        <div className="w-full flex flex-col gap-12 lg:gap-0">
          {steps.map((step) => (
            <div key={step.num} className="flex flex-col w-full gap-4 lg:gap-0">
              {/* Desktop table header */}
              <div className="hidden lg:flex w-full gap-3 border-b border-black">
                <div className="w-[80px] shrink-0 py-1.5">
                  <p className={tableHeaderLabel}>{step.num}</p>
                </div>
                <div className="flex flex-1 min-w-0">
                  <div className="flex-1 min-w-0 py-1.5">
                    <p className={tableHeaderLabel}>{fr.home.howItWorksStepsLabel}</p>
                  </div>
                  <div className="flex-1 min-w-0 py-1.5">
                    <p className={tableHeaderLabel}>{fr.home.howItWorksDetailsLabel}</p>
                  </div>
                </div>
                <div className="w-[350px] shrink-0 py-1.5" aria-hidden />
              </div>

              {/* Mobile: stacked */}
              <div className="flex flex-col gap-4 lg:hidden border-t border-black pt-4">
                <p className={tableHeaderLabel}>{step.num}</p>
                <p className="text-h5">{step.title}</p>
                <p className="text-medium">{step.text}</p>
                <PlaceholderImage
                  className="w-full aspect-[350/302]"
                  src={step.image}
                  alt={step.title}
                />
              </div>

              {/* Desktop: table row */}
              <div className="hidden lg:flex w-full gap-3">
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
                    src={step.image}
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
