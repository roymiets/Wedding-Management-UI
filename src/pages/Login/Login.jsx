import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MainLayout from "@/components/layout/MainLayout";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    localStorage.setItem("shaadihub-role", "customer");
    navigate("/dashboard");
  };

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-9rem)] bg-gradient-to-br from-rose-50 via-white to-pink-50">
        <div className="container mx-auto px-6 py-12 md:py-16">
          <div className="grid overflow-hidden rounded-[2rem] border border-rose-100 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)] md:grid-cols-2">
            <div className="bg-gradient-to-br from-rose-200 via-rose-100 to-white p-8 sm:p-10 lg:p-12">
              <div className="inline-flex rounded-full border border-rose-200 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-rose-600">
                Welcome back
              </div>

              <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Plan your dream wedding with ease.
              </h1>

              <p className="mt-4 max-w-md text-base text-slate-600">
                Access your saved vendor shortlist, compare quotes, and keep every detail organized in one place.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Manage bookings and vendor timelines",
                  "Save favorite venues and services",
                  "Track payments and event milestones",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl bg-white/70 p-3 shadow-sm ring-1 ring-rose-100">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-rose-500 text-sm font-bold text-white">
                      ✓
                    </span>
                    <span className="text-sm font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 sm:p-10 lg:p-12">
              <div className="mx-auto max-w-md">
                <div className="mb-8">
                  <p className="text-sm font-medium uppercase tracking-[0.2em] text-rose-500">
                    Account access
                  </p>
                  <h2 className="mt-2 text-3xl font-bold text-slate-900">Login</h2>
                </div>

                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium text-slate-700">
                      Email address
                    </label>
                    <Input id="email" type="email" placeholder="you@example.com" className="h-11 rounded-xl" />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="password" className="text-sm font-medium text-slate-700">
                      Password
                    </label>
                    <Input id="password" type="password" placeholder="Enter your password" className="h-11 rounded-xl" />
                  </div>

                  <div className="flex items-center justify-between gap-3 text-sm text-slate-600">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-rose-500 focus:ring-rose-500" />
                      Remember me
                    </label>
                    <Link to="/forgot-password" className="font-medium text-rose-600 hover:text-rose-500">
                      Forgot password?
                    </Link>
                  </div>

                  <Button
                    type="submit"
                    className="h-11 w-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-base font-semibold text-white shadow-[0_10px_20px_rgba(244,114,182,0.25)] hover:from-rose-600 hover:to-pink-600"
                  >
                    Login
                  </Button>
                </form>

                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase tracking-[0.2em] text-slate-400">
                    <span className="bg-white px-2">or continue with</span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="h-11 w-full rounded-full border-rose-200 bg-white text-rose-600 hover:bg-rose-50"
                >
                  Google
                </Button>

                <div className="mt-6 space-y-3 text-center text-sm text-slate-600">
                  <p>
                    Don’t have an account?{' '}
                    <Link to="/register" className="font-semibold text-rose-600 hover:text-rose-500">
                      Create one
                    </Link>
                  </p>
                  <p>
                    Are you a vendor?{' '}
                    <Link to="/vendor-login" className="font-semibold text-rose-600 hover:text-rose-500">
                      Vendor login
                    </Link>
                  </p>
                  <p>
                    Admin access?{' '}
                    <Link to="/admin-login" className="font-semibold text-rose-600 hover:text-rose-500">
                      Admin login
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

export default Login;