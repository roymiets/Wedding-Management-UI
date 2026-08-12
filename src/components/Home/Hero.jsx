import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(251,113,133,0.18),_transparent_40%),linear-gradient(180deg,_rgba(255,247,247,0.9),_rgba(255,255,255,0.8))]" />
      <div className="container relative mx-auto px-6 text-center">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-rose-100 bg-white/80 p-8 shadow-[0_20px_60px_rgba(15,23,42,0.04)] backdrop-blur-sm md:p-12">
          <span className="inline-flex rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
            Your wedding, beautifully planned
          </span>

          <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900 md:text-7xl">
            Plan Your Dream Wedding
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Find photographers, venues, decorators,
            caterers and everything needed for your
            special day.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-rose-600 hover:to-pink-600">
              <Link to="/vendors">Explore Vendors</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full border-rose-200 bg-white text-rose-600 hover:bg-rose-50">
              <Link to="/vendors">View Packages</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;