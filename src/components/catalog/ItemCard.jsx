import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import { slugify } from "../../utils/helpers";

export default function ItemCard({ item }) {
  const navigate = useNavigate();
  const [imgLoaded, setImgLoaded] = useState(false);

  const previewProps = item.itemprops.slice(0, 2);

  function handleClick() {
    navigate(`/item/${slugify(item.itemname)}`);
  }

  return (
    <Card
      onClick={handleClick}
      className="w-56 sm:w-64 lg:w-72 flex-shrink-0 overflow-hidden group"
    >
      {/* Image */}
      <div className="relative w-full h-36 sm:h-40 bg-border/40 overflow-hidden rounded-t-2xl">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-border/60 to-border/20 animate-pulse" />
        )}
        <img
          src={item.image}
          alt={item.itemname}
          onLoad={() => setImgLoaded(true)}
          className={`
            w-full h-full object-cover
            transition-all duration-500
            group-hover:scale-105
            ${imgLoaded ? "opacity-100" : "opacity-0"}
          `}
        />
        {/* Badge overlay */}
        <div className="absolute top-2.5 left-2.5">
          <Badge category={item.category} />
        </div>
      </div>

      {/* Body */}
      <div className="p-3.5 sm:p-4">
        <h3 className="text-sm sm:text-base font-bold text-ink leading-snug truncate mb-2.5">
          {item.itemname}
        </h3>

        {/* Prop previews */}
        <div className="flex flex-col gap-1.5">
          {previewProps.map((prop) => (
            <div key={prop.label} className="flex items-center justify-between gap-2">
              <span className="text-2xs font-medium text-ink-muted truncate">
                {prop.label}
              </span>
              <span className="text-2xs font-semibold text-ink bg-surface px-2 py-0.5 rounded-md border border-border truncate max-w-[50%]">
                {prop.value}
              </span>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-3.5 pt-3 border-t border-border flex items-center justify-between">
          <span className="text-2xs text-ink-muted">
            {item.itemprops.length} spec{item.itemprops.length !== 1 ? "s" : ""}
          </span>
          <span className="text-2xs font-semibold text-accent group-hover:underline">
            View details →
          </span>
        </div>
      </div>
    </Card>
  );
}