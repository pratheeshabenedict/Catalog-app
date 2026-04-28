export const categoryMeta = {
  Cars: {
    label: "Cars",
    emoji: "🚗",
    color: "cars",           
    borderColor: "border-cars/20",
    description: "Four-wheelers from daily drivers to supercars",
  },
  Bikes: {
    label: "Bikes",
    emoji: "🏍️",
    color: "bikes",
    borderColor: "border-bikes/20",
    description: "Two-wheelers from touring cruisers to track weapons",
  },
  Phones: {
    label: "Phones",
    emoji: "📱",
    color: "phones",
    borderColor: "border-phones/20",
    description: "Flagship smartphones across every ecosystem",
  },
  Computers: {
    label: "Computers",
    emoji: "💻",
    color: "computers",
    borderColor: "border-computers/20",
    description: "Laptops for work, gaming, and everything between",
  },
};

export const defaultMeta = {
  label: "Other",
  emoji: "📦",
  color: "accent",
  borderColor: "border-accent/20",
  description: "Miscellaneous items",
};

export function getCategoryMeta(category) {
  return categoryMeta[category] ?? defaultMeta;
}

export const categoryOrder = ["Cars", "Bikes", "Phones", "Computers"];