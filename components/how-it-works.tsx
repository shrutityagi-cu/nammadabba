export default function HowItWorks() {
          const steps = [
                    {
                              number: "01",
                              title: "Choose a Plan",
                              description:
                                        "Select 1, 2, 3 or 4 meals per day based on your schedule."
                    },
                    {
                              number: "02",
                              title: "Pick Delivery Slots",
                              description:
                                        "Choose lunch and dinner timings that fit your routine."
                    },
                    {
                              number: "03",
                              title: "Enjoy Daily Deliveries",
                              description:
                                        "Fresh meals arrive directly at your home, hostel or office."
                    },
                    {
                              number: "04",
                              title: "Pause Anytime",
                              description:
                                        "Travelling or on vacation? Pause deliveries with one click."
                    }
          ];

          return (
                    <section className="mx-auto max-w-7xl px-6 py-28">
                              <div className="mb-16 text-center">
                                        <div className="mb-4 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/60">
                                                  How It Works
                                        </div>

                                        <h2 className="text-4xl font-bold md:text-5xl">
                                                  Simple. Flexible. Reliable.
                                        </h2>
                              </div>

                              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                                        {steps.map((step) => (
                                                  <div
                                                            key={step.number}
                                                            className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
                                                  >
                                                            <div className="mb-6 text-5xl font-bold text-white/15">
                                                                      {step.number}
                                                            </div>

                                                            <h3 className="mb-3 text-xl font-semibold">
                                                                      {step.title}
                                                            </h3>

                                                            <p className="text-white/60">
                                                                      {step.description}
                                                            </p>
                                                  </div>
                                        ))}
                              </div>
                    </section>
          );
}