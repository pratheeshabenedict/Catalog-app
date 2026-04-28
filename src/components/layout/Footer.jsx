import { categoryOrder, getCategoryMeta } from "../../utils/categoryMeta";

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-border bg-surface-raised mt-12">
            <div className="page-wrap py-8 sm:py-10">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-1.5">
                            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center text-white text-xs font-black">
                                C
                            </div>
                            <span className="text-sm font-bold text-ink">
                                Catalog<span className="text-accent">.</span>
                            </span>
                        </div>
                        <p className="text-xs text-ink-muted max-w-xs">
                            A dynamic multi-category product catalog built with React + Tailwind.
                        </p>
                    </div>

                    {/* Category links */}
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {categoryOrder.map((cat) => {
                            const meta = getCategoryMeta(cat);
                            return (
                                <a
                                    key={cat}
                                    href={`#section-${cat}`}
                                    className="text-xs text-ink-muted hover:text-ink transition-colors flex items-center gap-1"
                                >
                                    <span>{meta.emoji}</span>
                                    <span>{meta.label}</span>
                                </a>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="mt-8 pt-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
                    <p className="text-2xs text-ink-muted">
                        © {year} Catalog. Frontend Developer Assignment.
                    </p>
                    <p className="text-2xs text-ink-muted">
                        Built with React · Tailwind CSS · Sans-serif Satoshi
                    </p>
                </div>
            </div>
        </footer>
    );
}