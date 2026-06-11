export default function Features() {
          const features = [
                    {
                              title: "Flexible Delivery Scheduling",
                              description:
                                        "Choose lunch and dinner delivery slots that fit your daily routine."
                    },
                    {
                              title: "Pause Anytime",
                              description:
                                        "Travelling for work or vacation? Pause your subscription instantly."
                    },
                    {
                              title: "Corporate Meal Plans",
                              description:
                                        "Affordable meal solutions for startups, teams and offices."
                    },
                    {
                              title: "Fresh Daily Meals",
                              description:
                                        "Prepared fresh every day with a rotating menu."
                    },
                    {
                              title: "Free Trial",
                              description:
                                        "Experience Namma Dabba before committing to a subscription."
                    },
                    {
                              title: "Subscription Management",
                              description:
                                        "Upgrade, downgrade or customize your meal plan anytime."
                    }
          ];

          return (
                    <section
                              id="features"
                              className="mx-auto max-w-7xl px-6 py-28"
                    >
                              <div className="mb-16 text-center">
                                        <h2 className="text-4xl font-bold">
                                                  Everything You Need
                                        </h2>

                                        <p className="mt-4 text-white/60">
                                                  Built for busy professionals and students.
                                        </p>
                              </div>

                              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                        {features.map((feature) => (
                                                  <div
                                                            key={feature.title}
                                                            className="rounded-3xl border border-white/10 bg-white/5 p-8"
                                                  >
                                                            <h3 className="mb-3 text-xl font-semibold">
                                                                      {feature.title}
                                                            </h3>

                                                            <p className="text-white/60">
                                                                      {feature.description}
                                                            </p>
                                                  </div>
                                        ))}
                              </div>
                    </section>
          );
}