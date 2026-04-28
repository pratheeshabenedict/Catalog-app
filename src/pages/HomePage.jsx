import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import CategorySection from "../components/catalog/CategorySection";
import { groupByCategory } from "../utils/helpers";

const grouped = groupByCategory(); 

export default function HomePage() {
    const location = useLocation();
    const hasScrolled = useRef(false);

    useEffect(() => {
        const scrollTo = location.state?.scrollTo;
        if (scrollTo && !hasScrolled.current) {
            hasScrolled.current = true;
            setTimeout(() => {
                document.getElementById(`section-${scrollTo}`)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }, 100); 
        }
    }, [location.state]);

    return (
        <div className="pb-16">

            {/* ── Hero ───────────────────────────────────────── */}
            <section className="bg-surface-raised border-b border-border">
                <div className="page-wrap py-10 sm:py-14 lg:py-16">
                    <div className="max-w-2xl">

                        {/* Eyebrow */}
                        <div className="inline-flex items-center gap-2 bg-accent-subtle border border-accent/20 text-accent text-2xs font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full mb-4">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                            Multi-Category Catalog
                        </div>

                        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-ink leading-tight tracking-tight mb-3">
                            Browse Everything<br />
                            <span className="text-accent">In One Place</span>
                        </h1>

                        <p className="text-sm sm:text-base text-ink-secondary leading-relaxed max-w-xl">
                            Cars, bikes, phones, and computers — all in a single catalog.
                            Click any item to explore its full specifications.
                        </p>

                        {/* Stats row */}
                        <div className="flex flex-wrap gap-4 sm:gap-6 mt-6 pt-6 border-t border-border">
                            {grouped.map(({ category, items }) => (
                                <a
                                    key={category}
                                    href={`#section-${category}`}
                                    className="flex items-center gap-2 group"
                                >
                                    <span className="text-base">{getCategoryEmoji(category)}</span>
                                    <div>
                                        <span className="text-sm font-bold text-ink group-hover:text-accent transition-colors">
                                            {items.length}
                                        </span>
                                        <span className="text-xs text-ink-muted ml-1">{category}</span>
                                    </div>
                                </a>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* ── Category Sections ──────────────────────────── */}
            <div className="divide-y divide-border/60">
                {grouped.map(({ category, items }) => (
                    <div key={category} id={`section-${category}`} className="scroll-mt-16">
                        <CategorySection category={category} items={items} />
                    </div>
                ))}
            </div>

        </div>
    );
}

function getCategoryEmoji(category) {
    const map = { Cars: "🚗", Bikes: "🏍️", Phones: "📱", Computers: "💻" };
    return map[category] ?? "📦";
}