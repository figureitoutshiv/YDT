import { Icon } from "@/components/icon";
import type { Metadata } from "next";
import { PageFrame } from "@/components/page-frame";
import { FaqSearch } from "@/components/faq-search";
import { Button, PageHero } from "@/components/ui";

export const metadata: Metadata = { title: "Frequently asked questions", description: "Answers to common questions about planning a journey with YourTripDost." };
export default function FaqPage() { return <PageFrame><PageHero eyebrow="A little clarity" title="How can we help?" description="Search the common questions below, or reach out to our travel team." /><section className="faq-page section-wrap"><FaqSearch /></section><section className="faq-cta"><div><p className="eyebrow">Still have questions?</p><h2>We’d be glad to talk it through.</h2></div><Button href="/contact" kind="forest">Contact Us <Icon name="arrow-up-right" /></Button></section></PageFrame>; }
