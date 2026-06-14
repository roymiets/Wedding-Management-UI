import { Button } from "@/components/ui/button";

function Hero() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6 text-center">

        <h1 className="text-5xl md:text-7xl font-bold">
          Plan Your Dream Wedding
        </h1>

        <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
          Find photographers, venues, decorators,
          caterers and everything needed for your
          special day.
        </p>

        <div className="mt-10">
          <Button size="lg">
            Explore Vendors
          </Button>
        </div>

      </div>
    </section>
  );
}

export default Hero;