"use client";

import { Icon } from "@/components/icon";

import { useMemo, useState } from "react";
import { faqGroups } from "@/lib/content";
import { Accordion } from "@/components/ui";

export function FaqSearch() {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("All questions");
  const filtered = useMemo(() => faqGroups.filter((group) => category === "All questions" || group.category === category).map((group) => ({ ...group, questions: group.questions.filter(([question, answer]) => `${question} ${answer}`.toLowerCase().includes(query.toLowerCase())) })).filter((group) => group.questions.length), [query, category]);
  return <><div className="faq-controls"><label className="faq-search"><span aria-hidden="true"><Icon name="search" /></span><input aria-label="Search travel planning questions" placeholder="Search travel planning questions" value={query} onChange={(event) => setQuery(event.target.value)} /></label><div className="faq-tabs" role="tablist" aria-label="FAQ category">{["All questions", ...faqGroups.map((g) => g.category)].map((name) => <button type="button" role="tab" aria-selected={category === name} className={category === name ? "selected" : ""} key={name} onClick={() => setCategory(name)}>{name}</button>)}</div></div>{filtered.length ? filtered.map((group) => <section className="faq-group" key={group.category}><h2>{group.category}</h2><Accordion items={group.questions} /></section>) : <div className="empty-state">No questions found. Try a different search, or <a href="/contact">contact the travel team</a>.</div>}</>;
}
