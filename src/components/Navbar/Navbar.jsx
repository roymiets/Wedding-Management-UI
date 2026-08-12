import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Heart } from "lucide-react";
import { Link, NavLink } from "react-router-dom";

const navItemClass = ({ isActive }) =>
  [
    "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200",
    isActive
      ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-[0_10px_20px_rgba(244,114,182,0.18)]"
      : "text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:shadow-sm ring-1 ring-transparent hover:ring-rose-100",
  ].join(" ");

function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-rose-100 bg-white/80 shadow-[0_8px_30px_rgba(244,114,182,0.06)] backdrop-blur-xl">
      <div className="container mx-auto px-6">
        <div className="flex h-18 items-center justify-between gap-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-pink-500 text-white shadow-[0_10px_20px_rgba(244,114,182,0.25)]">
              <Heart className="h-4 w-4 fill-white" />
            </span>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              ShaadiHub
            </span>
          </Link>

          <nav className="hidden items-center gap-2 rounded-full border border-rose-100 bg-white/80 p-1.5 shadow-sm md:flex">
            <NavLink to="/" className={navItemClass}>Home</NavLink>
            <NavLink to="/about" className={navItemClass}>About</NavLink>
            <NavLink to="/contact" className={navItemClass}>Contact Us</NavLink>
            <NavLink to="/vendors" className={navItemClass}>Vendors</NavLink>
            <NavLink to="/wishlist" className={navItemClass}>Wishlist</NavLink>
            <NavLink to="/compare" className={navItemClass}>Compare</NavLink>
            <NavLink to="/dashboard" className={navItemClass}>Dashboard</NavLink>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <Button
              asChild
              variant="outline"
              className="h-10 rounded-full border-rose-200 bg-white px-5 text-rose-600 shadow-sm hover:bg-rose-50"
            >
              <Link to="/login">Login</Link>
            </Button>

            <Button
              asChild
              className="h-10 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-5 text-white shadow-[0_10px_20px_rgba(244,114,182,0.25)] hover:from-rose-600 hover:to-pink-600"
            >
              <Link to="/register">Register</Link>
            </Button>
          </div>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-slate-700">
                  <Menu />
                </Button>
              </SheetTrigger>

              <SheetContent side="right" className="bg-white">
                <div className="mt-8 flex flex-col gap-5 text-base font-medium text-slate-700">
                  <Link to="/" className="hover:text-rose-500">Home</Link>
                  <Link to="/vendors" className="hover:text-rose-500">Vendors</Link>
                  <Link to="/about" className="hover:text-rose-500">About</Link>
                  <Link to="/contact" className="hover:text-rose-500">Contact Us</Link>

                  <Button asChild className="mt-2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white hover:from-rose-600 hover:to-pink-600">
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