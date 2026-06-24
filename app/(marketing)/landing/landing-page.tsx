"use client";

import { ArrowRight } from "lucide-react";

import Features from "@/components/features";
import Plans from "@/components/plans";
import ProductShowcase from "@/components/product-showcase";
import HowItWorks from "@/components/how-it-works";
import Testimonials from "@/components/testimonials";
import Footer from "@/components/footer";
import ProductsTable from "@/components/admin/products-table";
import DeliverySlots from "@/components/admin/delivery-slots";
import PauseRequests from "@/components/admin/pause-requests";


export default function LandingPage() {
          return (
                    <main className="min-h-screen bg-black text-white">
                              <nav className="border-b border-white/10">
                                        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                                                  <div className="text-xl font-semibold">
                                                            Namma Dabba
                                                  </div>

                                                  <div className="hidden gap-8 text-sm text-white/70 md:flex">
                                                            <a href="#features">Features</a>
                                                            <a href="#plans">Plans</a>
                                                            <a href="#about">About</a>
                                                  </div>

                                                  <button className="rounded-full border border-white/15 px-5 py-2 text-sm transition hover:bg-white hover:text-black">
                                                            Login
                                                  </button>
                                        </div>
                              </nav>

                              <section className="flex min-h-[85vh] items-center">
                                        <div className="mx-auto max-w-5xl px-6 text-center">
                                                  <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70">
                                                            Meal subscriptions for professionals & students
                                                  </div>

                                                  <h1 className="mx-auto max-w-4xl text-5xl font-bold leading-tight md:text-7xl">
                                                            Fresh Home-Cooked Meals
                                                            <br />
                                                            Delivered Daily
                                                  </h1>

                                                  <p className="mx-auto mt-8 max-w-2xl text-lg text-white/60">
                                                            Subscribe to daily lunch and dinner plans, schedule deliveries,
                                                            pause anytime during vacations, and enjoy healthy meals without
                                                            worrying about cooking.
                                                  </p>

                                                  <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                                                            <button className="rounded-full bg-white px-8 py-4 font-medium text-black transition hover:scale-105">
                                                                      Start Free Trial
                                                            </button>

                                                            <button className="flex items-center justify-center gap-2 rounded-full border border-white/15 px-8 py-4 transition hover:bg-white/5">
                                                                      View Plans
                                                                      <ArrowRight size={18} />
                                                            </button>
                                                  </div>

                                                  <div className="mt-20 grid gap-6 md:grid-cols-3">
                                                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                                                      <h3 className="mb-2 text-xl font-semibold">Lunch Scheduling</h3>
                                                                      <p className="text-white/60">
                                                                                Select delivery slots that match your work schedule.
                                                                      </p>
                                                            </div>

                                                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                                                      <h3 className="mb-2 text-xl font-semibold">Pause Anytime</h3>
                                                                      <p className="text-white/60">
                                                                                Going on vacation or work travel? Pause instantly.
                                                                      </p>
                                                            </div>

                                                            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
                                                                      <h3 className="mb-2 text-xl font-semibold">Fresh Daily Meals</h3>
                                                                      <p className="text-white/60">
                                                                                Healthy, affordable and home-style food delivered daily.
                                                                      </p>
                                                            </div>
                                                  </div>
                                        </div>
                              </section>
                              <Features />
                              <ProductShowcase />
                              <HowItWorks />
                              <Testimonials />
                              <ProductsTable />
                              <DeliverySlots />
                              <PauseRequests />
                              <Footer />
                              <Plans />
                    </main>
          );
}