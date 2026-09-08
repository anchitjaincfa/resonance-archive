import Link from "next/link";
import { flagshipSpecimen } from "@/domain";
import { Badge, Card, Container, LinkButton, PrototypeDisclosure, SectionHeader } from "../ui";

const conceptInstruments = [
  { id: flagshipSpecimen.id, slug: flagshipSpecimen.slug, name: flagshipSpecimen.name, origin: flagshipSpecimen.region, detail: "Free reed · sustained", color: "ochre" },
  { id: "SYN-VRN-0002", slug: null, name: "Varuna Horn", origin: "Synthetic concept region", detail: "Air column · sustained", color: "blue" },
  { id: "SYN-TAM-0003", slug: null, name: "Tama Frame", origin: "Synthetic concept region", detail: "Membrane · hand percussion", color: "rose" },
] as const;

const captureSteps = [
  ["01", "Rights before microphones", "Define ownership, cultural consent, permitted uses, attribution, and withdrawal terms before a session is planned."],
  ["02", "Record for playability", "Map native tuning, dynamics, articulations, and round robins around how the instrument is actually performed."],
  ["03", "Ship the evidence", "Keep source, processing, rights status, and file integrity legible beside the resulting instrument."],
] as const;

export default function Home() {
  return (
    <>
      <section className="hero">
        <Container className="hero-grid">
          <div className="hero-copy">
            <Badge tone="accent">Rare instruments · deeply playable</Badge>
            <h1>Every instrument holds a world.</h1>
            <p className="lede">A vision for a catalog built with exceptional musicians: playable sample libraries in native tunings, with provenance and fair participation carried into every title.</p>
            <div className="actions">
              <LinkButton href="/discover">Explore concept catalog <span aria-hidden="true">↗</span></LinkButton>
              <LinkButton href={`/instruments/${flagshipSpecimen.slug}`} tone="quiet">Open flagship specimen</LinkButton>
            </div>
            <p className="hero-footnote">Concept experience only. The synthetic audio demonstrations use deterministic synthesis, not captured instruments.</p>
          </div>
          <div className="hero-art" role="img" aria-label="Abstract data illustration of a string instrument sample map">
            <div className="orbit orbit--outer" aria-hidden="true" />
            <div className="orbit orbit--inner" aria-hidden="true" />
            <div className="specimen-sheet">
              <div className="sheet-meta"><span>SPECIMEN / 001</span><span>44.1 KHZ</span></div>
              <div className="string-map" aria-hidden="true">{[28, 46, 61, 78, 91, 69, 52, 36].map((height, index) => <i key={index} style={{ height: `${height}%` }} />)}</div>
              <div><p className="sheet-label">Concept instrument</p><h2>{flagshipSpecimen.name}</h2><p>Free reed / tuning study</p></div>
              <div className="sheet-footer"><span>{flagshipSpecimen.id}</span><span>SYNTHETIC CONCEPT</span></div>
            </div>
          </div>
        </Container>
      </section>

      <div className="signal-strip" aria-hidden="true">NATIVE TUNINGS <i /> DOCUMENTED RIGHTS <i /> VERIFIABLE SOURCES <i /> PERFORMER PARTICIPATION</div>

      <section className="section section--paper" aria-labelledby="catalog-heading">
        <Container>
          <SectionHeader id="catalog-heading" eyebrow="Concept catalog / 01" title="Sounds with a point of view." description="A sparse preview of how distinctive instruments could be documented, explored, and made deeply playable." />
          <div className="catalog-grid">
            {conceptInstruments.map((instrument, index) => (
              <Card key={instrument.id} className="instrument-card">
                <div className={`instrument-art instrument-art--${instrument.color}`} aria-hidden="true"><span>0{index + 1}</span><i /><i /></div>
                <div className="card-meta"><Badge>Concept specimen</Badge><span>{instrument.id}</span></div>
                <h3>{instrument.name}</h3>
                <p>{instrument.origin}</p>
                <div className="card-rule" />
                <p className="card-detail">{instrument.detail}</p>
                <Link className="text-link" href={instrument.slug ? `/instruments/${instrument.slug}` : "/discover"}>{index === 0 ? "Examine specimen" : "View in catalog"} <span aria-hidden="true">→</span></Link>
                <PrototypeDisclosure compact>This specimen and its identity are synthetic.</PrototypeDisclosure>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="section section--studio" aria-labelledby="method-heading">
        <Container className="method-grid">
          <div>
            <SectionHeader id="method-heading" inverse eyebrow="Method / 02" title="The recording is only half the instrument." description="The other half is a transparent chain of consent, context, craft, and verification." />
            <PrototypeDisclosure inverse>The prototype demonstrates a future operating model. It does not represent completed sessions, signed rights, or released products.</PrototypeDisclosure>
          </div>
          <ol className="steps">
            {captureSteps.map(([number, title, description]) => <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{description}</p></div></li>)}
          </ol>
        </Container>
      </section>

      <section className="section section--provenance">
        <Container className="provenance-grid">
          <section className="proof-panel" aria-label="Illustrative provenance record">
            <div className="proof-top"><span>PROVENANCE RECORD</span><Badge tone="verified">Computed in specimen</Badge></div>
            <div className="waveform" aria-hidden="true">{[22,38,65,48,82,55,92,44,71,34,61,87,52,73,29,47,77,58,36,68,43,84,54,31].map((height,index)=><i key={index} style={{height:`${height}%`}} />)}</div>
            <dl><div><dt>Asset</dt><dd>{flagshipSpecimen.id} / A3 / sustain · synthetic asset</dd></div><div><dt>Source</dt><dd>Generated PCM placeholder</dd></div><div><dt>Integrity</dt><dd>SHA-256 in specimen</dd></div></dl>
          </section>
          <div>
            <p className="eyebrow">Proof, not promises / 03</p>
            <h2>Hear the sound. Inspect the chain.</h2>
            <p>Each eventual title is intended to connect what you hear to its session recipe, permissions, transformations, and integrity record. The flagship prototype makes that model testable with generated audio.</p>
            <LinkButton href={`/instruments/${flagshipSpecimen.slug}/provenance`} tone="quiet">Inspect synthetic provenance model <span aria-hidden="true">↗</span></LinkButton>
          </div>
        </Container>
      </section>

      <section className="closing">
        <Container className="closing-grid">
          <div><p className="eyebrow">A wider palette, responsibly built</p><h2>Start with the instrument.</h2></div>
          <div><p>Explore the concept, test the prototype tools, or walk through the rights gate for a proposed instrument. Nothing is submitted or transmitted.</p><div className="actions"><LinkButton href="/discover">Browse the catalog</LinkButton><LinkButton href="/submit" tone="paper">Propose an instrument</LinkButton></div></div>
        </Container>
      </section>
    </>
  );
}
