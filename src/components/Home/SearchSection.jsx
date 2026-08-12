import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function SearchSection() {
  return (
    <section className="py-8 md:py-10">
      <div className="container mx-auto px-6">
        <div className="mx-auto max-w-5xl rounded-[1.75rem] border border-rose-100 bg-white/80 p-4 shadow-[0_20px_50px_rgba(244,114,182,0.08)] backdrop-blur-sm md:p-6">
          <div className="flex flex-col gap-4 md:flex-row">
            <Input
              placeholder="Search photographers, venues, caterers..."
              className="h-12 rounded-full border-rose-100 bg-rose-50/60 text-base focus-visible:ring-rose-200"
            />

            <Button className="h-12 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-6 text-white hover:from-rose-600 hover:to-pink-600">
              <Search className="mr-2 h-4 w-4" />
              Search
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SearchSection;