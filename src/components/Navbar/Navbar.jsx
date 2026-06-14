import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Heart } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex h-16 items-center justify-between">

          <div className="flex items-center gap-2">
            <Heart className="h-6 w-6" />
            <span className="text-xl font-bold">
              ShaadiHub
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/vendors">Vendors</Link>    
               <Link to="/venues">Venues</Link>    
          </nav>

          <div className="hidden md:flex gap-3">
            <Button variant="outline">
              <Link to="/login">Login</Link>
            </Button>

            <Button>
            <Link to="/register">Register</Link>
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu />
                </Button>
              </SheetTrigger>

              <SheetContent side="right">
                <div className="mt-8 flex flex-col gap-5">
                  <Link to="/">Home</Link>
                  <Link to="/vendors">Vendors</Link>
                  <Link to="/venues">Venues</Link>
                  <Link to="/about">About</Link>

                  <Button>
                    <Link to="/login">Login</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>

        </div>
      </div>
    </header>
  );
}

export default Navbar;