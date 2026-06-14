import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function SearchSection() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-6">

        <div className="max-w-4xl mx-auto">

          <div className="flex gap-4">

            <Input
              placeholder="Search photographers, venues, caterers..."
            />

            <Button>
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default SearchSection;