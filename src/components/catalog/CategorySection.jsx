import SectionHeader from "../ui/SectionHeader";
import ItemCard from "./ItemCard";

export default function CategorySection({ category, items }) {
  return (
    <section className="py-6 sm:py-8">
      <div className="page-wrap">
        <SectionHeader category={category} itemCount={items.length} />
      </div>

      {/*
        Scroll row breaks out of page-wrap on mobile so cards
        bleed to the edge - giving a native app feel.
        On lg+ it stays constrained.
      */}
      <div className="pl-4 sm:pl-6 lg:pl-0 lg:page-wrap">
        <div className="scroll-row lg:flex lg:flex-wrap lg:gap-4 lg:overflow-visible lg:pb-0">
          {items.map((item) => (
            <ItemCard key={item.itemname} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}