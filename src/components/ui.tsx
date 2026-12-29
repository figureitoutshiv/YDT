import { Icon } from "@/components/icon";
import Link from "next/link";
import type { ReactNode } from "react";

export function Button({ children, href, kind = "forest", type = "button" }: { children: ReactNode; href?: string; kind?: "forest" | "ivory" | "outline"; type?: "button" | "submit" }) {
  const className = `button button-${kind}`;
  return href ? <Link className={className} href={href}>{children}</Link> : <button className={className} type={type}>{children}</button>;
}
export function Eyebrow({ children }: { children: ReactNode }) { return <p className="eyebrow">{children}</p>; }
export function PageHero({ eyebrow, title, description, image, video, children }: { eyebrow: string; title: string; description: string; image?: string; video?: string; children?: ReactNode }) {
  return <section className="page-hero" style={image ? { backgroundImage: `linear-gradient(90deg,rgba(22,29,24,.67),rgba(22,29,24,.18)),linear-gradient(0deg,rgba(22,29,24,.35),transparent),url('${image}')` } : undefined}>
    {video && <><video className="page-hero-video" autoPlay muted loop playsInline preload="metadata" poster={image} aria-hidden="true" tabIndex={-1}><source src={video} type="video/mp4" /></video><div className="page-hero-shade" /></>}
    <div className="page-hero-copy"><Eyebrow>{eyebrow}</Eyebrow><h1>{title}</h1><p>{description}</p>{children}</div>
  </section>;
}
export function SectionTitle({ eyebrow, title, description, href, linkLabel }: { eyebrow?: string; title: string; description?: string; href?: string; linkLabel?: string }) {
  return <div className="section-title">{eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}<div><h2>{title}</h2>{description && <p>{description}</p>}{href && <Link className="text-link" href={href}>{linkLabel || "View all"} <Icon name="arrow-up-right" /></Link>}</div></div>;
}
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) { return <article className={`card ${className}`}>{children}</article>; }
export function Pill({ children }: { children: ReactNode }) { return <span className="pill">{children}</span>; }
export function Field({ label, name, type = "text", required = false, options, placeholder, min }: { label: string; name: string; type?: string; required?: boolean; options?: string[]; placeholder?: string; min?: number | string }) {
  return <label className="field"><span>{label}{required && <i aria-hidden="true"> *</i>}</span>{options ? <select name={name} required={required} defaultValue=""><option value="" disabled>{placeholder || `Choose ${label.toLowerCase()}`}</option>{options.map((option) => <option key={option}>{option}</option>)}</select> : <input name={name} type={type} required={required} placeholder={placeholder} min={min} />}</label>;
}
export function TextAreaField({ label, name, required = false, placeholder }: { label: string; name: string; required?: boolean; placeholder?: string }) { return <label className="field"><span>{label}{required && <i aria-hidden="true"> *</i>}</span><textarea name={name} required={required} placeholder={placeholder} rows={4} /></label>; }
export function Accordion({ items }: { items: Array<[string, string]> }) { return <div className="accordion">{items.map(([question, answer]) => <details className="accordion-item" key={question}><summary>{question}<span aria-hidden="true"><Icon name="plus" /></span></summary><p>{answer}</p></details>)}</div>; }
export function Stepper({ current, labels }: { current: number; labels: string[] }) { return <ol className="stepper">{labels.map((label, index) => <li className={index + 1 === current ? "active" : index + 1 < current ? "complete" : ""} key={label}><span>{index + 1 < current ? <Icon name="check" /> : index + 1}</span><b>{label}</b></li>)}</ol>; }
