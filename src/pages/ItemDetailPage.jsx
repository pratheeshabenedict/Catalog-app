import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { getItemBySlug } from "../utils/helpers";
import PropRow from "../components/catalog/PropRow";
import Badge from "../components/ui/Badge";
import { getCategoryMeta } from "../utils/categoryMeta";

export default function ItemDetailPage() {
    const { itemSlug } = useParams();
    const navigate = useNavigate();
    const [imgLoaded, setImgLoaded] = useState(false);
    const [imgError, setImgError] = useState(false);

    const item = getItemBySlug(itemSlug);
    const meta = item ? getCategoryMeta(item.category) : null;

    if (!item) {
        return (
            <div className="page-wrap py-24 flex flex-col items-center justify-center text-center gap-4">
                <span className="text-5xl">🔍</span>
                <h2 className="text-xl font-bold text-ink">Item not found</h2>
                <p className="text-sm text-ink-muted max-w-xs">
                    The item you're looking for doesn't exist or the URL is incorrect.
                </p>
                <button onClick={() => navigate("/")} className="btn-primary mt-2">
                    ← Back to Catalog
                </button>
            </div>
        );
    }

    return (
        <div className="pb-16">

            {/* ── Breadcrumb ───────────────────────────────── */}
            <div className="border-b border-border bg-surface-raised">
                <div className="page-wrap py-3 flex items-center gap-2 text-xs text-ink-muted">
                    <button
                        onClick={() => navigate("/")}
                        className="hover:text-ink transition-colors"
                    >
                        Catalog
                    </button>
                    <span>/</span>
                    <button
                        onClick={() => navigate("/", { state: { scrollTo: item.category } })}
                        className="hover:text-ink transition-colors"
                    >
                        {meta.emoji} {item.category}
                    </button>
                    <span>/</span>
                    <span className="text-ink font-medium truncate max-w-[140px] sm:max-w-none">
                        {item.itemname}
                    </span>
                </div>
            </div>

            {/* ── Main content ─────────────────────────────── */}
            <div className="page-wrap pt-6 sm:pt-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 xl:gap-16">

                    {/* ── LEFT — Image ─────────────────────────── */}
                    <div className="w-full">
                        <div
                            className={`
                relative w-full rounded-2xl overflow-hidden border border-border
                bg-gradient-to-br from-border/40 to-border/10
                aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]
              `}
                        >
                            {/* Skeleton */}
                            {!imgLoaded && !imgError && (
                                <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-border/60 to-border/20" />
                            )}

                            {/* Fallback */}
                            {imgError && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-ink-muted">
                                    <span className="text-4xl">{meta.emoji}</span>
                                    <span className="text-xs">Image unavailable</span>
                                </div>
                            )}

                            {/* Image */}
                            {!imgError && (
                                <img
                                    src={item.image}
                                    alt={item.itemname}
                                    onLoad={() => setImgLoaded(true)}
                                    onError={() => setImgError(true)}
                                    className={`
                    w-full h-full object-cover
                    transition-opacity duration-500
                    ${imgLoaded ? "opacity-100" : "opacity-0"}
                  `}
                                />
                            )}

                            {/* Category badge pinned to image */}
                            <div className="absolute top-3 left-3">
                                <Badge category={item.category} />
                            </div>
                        </div>

                        {/* Back button below image on mobile */}
                        <button
                            onClick={() => navigate(-1)}
                            className="btn-ghost w-full justify-center mt-4 lg:hidden"
                        >
                            ← Back
                        </button>
                    </div>

                    {/* ── RIGHT — Details ──────────────────────── */}
                    <div className="flex flex-col">

                        {/* Header */}
                        <div className="mb-6">
                            <div className="flex items-start justify-between gap-3 mb-2">
                                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-ink leading-tight">
                                    {item.itemname}
                                </h1>
                                {/* Back button — desktop only */}
                                <button
                                    onClick={() => navigate(-1)}
                                    className="btn-ghost hidden lg:inline-flex flex-shrink-0 mt-1"
                                >
                                    ← Back
                                </button>
                            </div>

                            <div className="flex items-center gap-2.5 mt-3">
                                <Badge category={item.category} />
                                <span className="text-xs text-ink-muted">
                                    {item.itemprops.length} specification{item.itemprops.length !== 1 ? "s" : ""}
                                </span>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="h-px bg-border mb-5" />

                        {/* Specs heading */}
                        <h2 className="text-xs font-semibold text-ink-muted uppercase tracking-widest mb-3">
                            Specifications
                        </h2>

                        {/* Props list — all itemprops rendered dynamically */}
                        <div className="flex flex-col gap-2">
                            {item.itemprops.map((prop, index) => (
                                <PropRow
                                    key={prop.label}
                                    label={prop.label}
                                    value={prop.value}
                                    index={index}
                                />
                            ))}
                        </div>

                        {/* CTA footer */}
                        <div className="mt-8 pt-5 border-t border-border flex flex-col sm:flex-row gap-3">
                            <button
                                onClick={() => navigate("/")}
                                className="btn-ghost flex-1 justify-center"
                            >
                                ← All Categories
                            </button>
                            <button
                                onClick={() =>
                                    navigate("/", { state: { scrollTo: item.category } })
                                }
                                className="btn-primary flex-1 justify-center"
                            >
                                More {meta.emoji} {item.category}
                            </button>
                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}