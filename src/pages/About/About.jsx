import MainLayout from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { HeartHandshake, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  {
    icon: HeartHandshake,
    title: "Trusted connections",
    text: "We help couples discover professionals they can genuinely trust for their most important celebration.",
  },
  {
    icon: ShieldCheck,
    title: "Verified quality",
    text: "Every vendor is reviewed for quality, reliability, and service to make decision-making easier.",
  },
  {
    icon: Sparkles,
    title: "Curated experiences",
    text: "We bring together premium options and personalized recommendations tailored to your wedding vision.",
  },
  {
    icon: TrendingUp,
    title: "Smart planning",
    text: "Save time with better discovery, transparent pricing, and a smoother planning journey from start to finish.",
  },
];

const stats = [
  { label: "Weddings planned", value: "5000+" },
  { label: "Verified vendors", value: "1200+" },
  { label: "Cities served", value: "50+" },
  { label: "Average rating", value: "4.8/5" },
];

function About() {
  return (
    <MainLayout>
      <div className="bg-gradient-to-b from-rose-50 via-white to-white pb-20">
        <div className="container mx-auto px-6 py-12 md:py-16">
          <section className="rounded-[2rem] border border-rose-100 bg-white p-8 shadow-[0_20px_60px_rgba(15,23,42,0.04)] md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
                  About ShaadiHub
                </p>
                <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                  Making wedding planning joyful, transparent, and easy.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
                  ShaadiHub is a wedding marketplace built for couples who want beautiful celebrations without the confusion of endless searching. We connect people with the right vendors, trusted packages, and dependable planning support.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button asChild className="rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-rose-600 hover:to-pink-600">
                    <Link to="/vendors">Explore vendors</Link>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full border-rose-200 bg-white text-rose-600 hover:bg-rose-50">
                    <Link to="/register">Create account</Link>
                  </Button>
                </div>
              </div>

              <div className="rounded-[2rem] border border-rose-100 bg-gradient-to-br from-rose-100 via-white to-pink-50 p-6">
                <div className="rounded-[1.5rem] bg-white p-5 shadow-sm ring-1 ring-rose-100">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">Our mission</p>
                  <p className="mt-4 text-lg leading-8 text-slate-700">
                    To help every couple discover the right people, places, and experiences for one of life’s most meaningful celebrations.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-[1.5rem] border border-rose-100 bg-white p-6 text-center shadow-[0_14px_35px_rgba(244,114,182,0.06)]">
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                <p className="mt-2 text-sm text-slate-600">{stat.label}</p>
              </div>
            ))}
          </section>

          <section className="mt-16">
            <div className="mb-8 text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">Why we exist</p>
              <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">Built for beautiful beginnings</h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {values.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-[1.5rem] border border-rose-100 bg-white p-6 shadow-[0_14px_35px_rgba(244,114,182,0.06)]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-pink-50 text-rose-600 ring-1 ring-rose-100">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}

export default About;
