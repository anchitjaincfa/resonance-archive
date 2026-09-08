import { PageIntro, SpecimenVisual, TruthNotice } from "@/components/ProductSurface";
import { Badge, Container } from "@/ui";

const specimens = [
  { id: "SYN-HRM-0001", slug: "reed-harmonium-study", name: "Reed Harmonium Study", family: "Free reed", region: "South Asia — research required", tone: "ochre" as const, status: "Flagship detail built" },
  { id: "SYN-BOW-0002", slug: "bowed-resonator-concept", name: "Bowed Resonator Concept", family: "Bowed string", region: "Synthetic region", tone: "blue" as const, status: "Catalog concept only" },
  { id: "SYN-FRM-0003", slug: "frame-drum-concept", name: "Frame Drum Concept", family: "Membrane", region: "Synthetic region", tone: "rose" as const, status: "Catalog concept only" },
] as const;

export default function DiscoverPage() {
  return <><PageIntro eyebrow="Catalog / synthetic specimens" title="Find an unfamiliar color." description="Browse a deliberately small concept catalog by family, playing character, and research status."><TruthNotice>All three entries and their metadata are synthetic. Only the flagship has a detailed prototype; none represents a recorded product.</TruthNotice></PageIntro><section className="surface-section"><Container><div className="filter-bar" aria-label="Catalog facets"><span>Showing 3 concept entries</span><div><span className="filter-chip">All families</span><span className="filter-chip">All regions</span><span className="filter-chip">Any articulation</span></div></div><div className="surface-card-grid">{specimens.map((item)=><article className="catalog-card" key={item.id}><SpecimenVisual label={item.id} tone={item.tone}/><div className="catalog-card__copy"><div className="card-meta"><Badge>synthetic</Badge><span>{item.family}</span></div><h2>{item.name}</h2><p>{item.region}</p><p className="microcopy">{item.status}</p>{item.slug === "reed-harmonium-study" ? <a className="text-link" href={`/instruments/${item.slug}`}>Open specimen →</a> : <span className="unavailable-label">Detail page not built</span>}</div></article>)}</div></Container></section></>;
}
