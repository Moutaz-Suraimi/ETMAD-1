import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Reviews } from "@/components/Reviews";
import { Contact } from "@/components/Contact";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "إعتماد للتعقيب والخدمات العامة | خدمات حكومية متكاملة",
  description: "إعتماد للتعقيب والخدمات العامة - خدمات حكومية متكاملة بسرعة واحترافية في المملكة العربية السعودية. تخليص معاملات، خدمات مركبات، تأشيرات وأعمال.",
  openGraph: {
    title: "إعتماد للتعقيب والخدمات العامة",
    description: "خدمات حكومية متكاملة بسرعة واحترافية",
  },
  twitter: {
    title: "إعتماد للتعقيب والخدمات العامة",
    description: "خدمات حكومية متكاملة بسرعة واحترافية",
  },
};

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <Services />
        <Reviews />
        <Contact />
      </main>
      <FloatingWhatsApp />
    </div>
  );
}
