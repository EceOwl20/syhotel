import GastronomyCard, {
  type GastronomyItem,
} from "./GastronomyCard";

import RevealGroup from "./RevealGroup";
import RevealItem from "./RevealItem";

type GastronomySectionProps = {
  items: GastronomyItem[];
  title?: string;
  description?: string;
};

export default function GastronomySection({
  items,
  title = "GASTRONOMİ",
  description,
}: GastronomySectionProps) {
  return (
    <section className="w-full bg-[#b9876b] px-4 py-16 md:px-9 md:py-20">
      <div className="mx-auto max-w-[1800px]">
        {/* Heading */}
        <div className="mb-14 flex flex-col items-center text-center text-white">
          <h2 className="text-[30px] font-extralight leading-[1.2] md:text-[40px]">
            {title}
          </h2>

          {description && (
            <p className="mt-6 max-w-[1500px] text-[14px] font-normal leading-[1.66] md:text-[16px]">
              {description}
            </p>
          )}
        </div>

        {/* Cards */}
        <RevealGroup className="grid grid-cols-2 items-start gap-x-4 gap-y-5 md:gap-x-6 lg:grid-cols-4 lg:gap-8">
          {items.map((item, index) => (
            <div
              key={item.id}
              className={`
                min-w-0
                ${
                  index % 2 === 1
                    ? "mt-8 md:mt-10 lg:mt-0"
                    : ""
                }
              `}
            >
              <RevealItem delay={index % 2 === 0 ? 0 : 200}>
                <GastronomyCard item={item} />
              </RevealItem>
            </div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
