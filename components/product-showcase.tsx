"use client";

import Image from "next/image";
import { products } from "@/data/products";
import { ArrowRight } from "lucide-react";

export default function ProductShowcase() {
          return (
                    <section
                              id="products"
                              className="mx-auto max-w-7xl px-6 py-28"
                    >
                              <div className="mb-16 text-center">
                                        <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60">
                                                  Popular Meals
                                        </div>

                                        <h2 className="text-4xl font-bold md:text-5xl">
                                                  Fresh Meals Crafted Daily
                                        </h2>

                                        <p className="mx-auto mt-5 max-w-2xl text-lg text-white/60">
                                                  Home-style food designed for professionals, students and busy
                                                  individuals who want healthy meals without the hassle of cooking.
                                        </p>
                              </div>

                              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                                        {products.map((product) => (
                                                  <div
                                                            key={product.id}
                                                            className="group overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:-translate-y-2 hover:border-white/20 hover:bg-white/[0.05]"
                                                  >
                                                            <div className="relative h-56 overflow-hidden">
                                                                      <Image
                                                                                src={product.image}
                                                                                alt={product.name}
                                                                                fill
                                                                                className="object-cover transition duration-500 group-hover:scale-110"
                                                                      />

                                                                      <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/70 px-3 py-1 text-xs text-white backdrop-blur-md">
                                                                                {product.category}
                                                                      </div>
                                                            </div>

                                                            <div className="p-6">
                                                                      <div className="mb-2 flex items-center justify-between">
                                                                                <h3 className="text-xl font-semibold">
                                                                                          {product.name}
                                                                                </h3>

                                                                                <span className="font-bold text-white">
                                                                                          ₹{product.price}
                                                                                </span>
                                                                      </div>

                                                                      <p className="mb-6 text-sm leading-relaxed text-white/60">
                                                                                {product.description}
                                                                      </p>

                                                                      <button className="flex w-full items-center justify-center gap-2 rounded-full border border-white/10 py-3 text-sm font-medium transition hover:bg-white hover:text-black">
                                                                                Subscribe
                                                                                <ArrowRight size={16} />
                                                                      </button>
                                                            </div>
                                                  </div>
                                        ))}
                              </div>
                    </section>
          );
}