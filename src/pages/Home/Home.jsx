import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Home/Hero";
import Categories from "@/components/home/Categories";
import FeaturedVendors from "@/components/home/FeaturedVendors";
import SearchSection from "@/components/home/SearchSection";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck2,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const trustPoints = [
  {
    icon: ShieldCheck,
    title: "Verified vendors",
    text: "Every vendor is checked for quality, trust, and service reliability.",
  },
  {
    icon: MapPin,
    title: "Local discovery",
    text: "Find the best wedding professionals near your city and venue location.",
  },
  {
    icon: Sparkles,
    title: "Curated experiences",
    text: "Explore premium packages tailored for modern Indian weddings and events.",
  },
  {
    icon: Users,
    title: "Fast decisions",
    text: "Compare ratings, packages, and pricing to choose the right fit quickly.",
  },
];

const steps = [
  {
    number: "01",
    title: "Search your style",
    text: "Browse by venue, photography, catering, decor, and more.",
    icon: Search,
  },
  {
    number: "02",
    title: "Compare and shortlist",
    text: "Check ratings, pricing, and portfolio highlights before choosing.",
    icon: BadgeCheck,
  },
  {
    number: "03",
    title: "Book with confidence",
    text: "Finalize your perfect vendor and plan the big day with ease.",
    icon: CalendarCheck2,
  },
];

const testimonials = [
  {
    name: "Aisha & Rohan",
    city: "Bangalore",
    quote:
      "We found our dream venue and photographer in just one weekend. The platform made decisions so much easier.",
  },
  {
    name: "Meera & Arjun",
    city: "Mysore",
    quote:
      "The vendor profiles were clear, authentic, and well-curated. It felt like booking from a premium wedding guide.",
  },
  {
    name: "Nisha & Varun",
    city: "Hyderabad",
    quote:
      "We compared packages in minutes and shortlisted the best options without the stress of endless searching.",
  },
];

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SearchSection />
      <Categories />
      <FeaturedVendors />

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
              Why couples choose us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Everything you need for a stress-free wedding
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {trustPoints.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-[1.5rem] border border-rose-100 bg-white p-6 shadow-[0_14px_35px_rgba(251,113,133,0.06)]"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-100 to-pink-50 text-rose-600 ring-1 ring-rose-100">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-rose-50/80 to-white py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Find the right vendors in three simple steps
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map(({ number, title, text, icon: Icon }) => (
              <div
                key={number}
                className="rounded-[1.75rem] border border-rose-100 bg-white p-7 shadow-[0_16px_40px_rgba(244,114,182,0.08)]"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
                    {number}
                  </span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 ring-1 ring-rose-100">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-slate-900">{title}</h3>
                <p className="mt-3 text-base leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-500">
              Couple stories
            </p>
            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Loved by couples planning their next chapter
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map(({ name, city, quote }) => (
              <div
                key={name}
                className="rounded-[1.75rem] border border-rose-100 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.04)]"
              >
                <div className="mb-5 flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={`${name}-${index}`} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="text-base leading-7 text-slate-700">“{quote}”</p>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <h3 className="font-semibold text-slate-900">{name}</h3>
                  <p className="text-sm text-slate-500">{city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container mx-auto px-6">
          <div className="rounded-[2rem] border border-rose-100 bg-gradient-to-r from-rose-500 via-pink-500 to-pink-600 p-8 text-white shadow-[0_20px_60px_rgba(244,114,182,0.25)] md:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-rose-100">
                  Ready to begin?
                </p>
                <h2 className="mt-3 text-3xl font-bold md:text-4xl">
                  Start planning your dream wedding today
                </h2>
                <p className="mt-3 text-base text-rose-50">
                  Discover trusted vendors, compare packages, and book the professionals who match your vision.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="rounded-full bg-white text-rose-600 hover:bg-rose-50"
                >
                  <Link to="/vendors">
                    Explore vendors
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-full border-white/60 bg-transparent text-white hover:bg-white/10"
                >
                  <Link to="/register">
                    Create account
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;