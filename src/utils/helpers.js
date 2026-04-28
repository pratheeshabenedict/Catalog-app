import catalog from "../data/catalog.json";
import { categoryOrder } from "./categoryMeta";

export function slugify(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")   
    .replace(/\s+/g, "-")            
    .replace(/-+/g, "-");            
}

export function getItemBySlug(slug) {
  return catalog.find((item) => slugify(item.itemname) === slug) ?? null;
}


export function groupByCategory(items = catalog) {
  const map = items.reduce((acc, item) => {
    const key = item.category;
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const known = categoryOrder.filter((cat) => map[cat]);
  const unknown = Object.keys(map).filter((cat) => !categoryOrder.includes(cat));

  return [...known, ...unknown].map((category) => ({
    category,
    items: map[category],
  }));
}

export function getItemsByCategory(category) {
  return catalog.filter((item) => item.category === category);
}

export function getAllCategories() {
  return [...new Set(catalog.map((item) => item.category))];
}