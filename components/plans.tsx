export default function Plans() {
          const plans = [
                    {
                              name: "Lite",
                              meals: "1 Meal / Day",
                              price: "₹1999"
                    },
                    {
                              name: "Professional",
                              meals: "2 Meals / Day",
                              price: "₹3499"
                    },
                    {
                              name: "Executive",
                              meals: "3 Meals / Day",
                              price: "₹4999"
                    },
                    {
                              name: "Corporate+",
                              meals: "4 Meals / Day",
                              price: "₹6499"
                    }
          ];

          return (
                    <section
                              id="plans"
                              className="mx-auto max-w-7xl px-6 py-28"
                    >
                              <div className="mb-16 text-center">
                                        <h2 className="text-4xl font-bold">
                                                  Subscription Plans
                                        </h2>

                                        <p className="mt-4 text-white/60">
                                                  Choose a plan that matches your lifestyle.
                                        </p>
                              </div>

                              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                                        {plans.map((plan) => (
                                                  <div
                                                            key={plan.name}
                                                            className="rounded-3xl border border-white/10 bg-white/5 p-8"
                                                  >
                                                            <h3 className="text-2xl font-semibold">
                                                                      {plan.name}
                                                            </h3>

                                                            <p className="mt-4 text-white/60">
                                                                      {plan.meals}
                                                            </p>

                                                            <div className="mt-8 text-4xl font-bold">
                                                                      {plan.price}
                                                            </div>

                                                            <button className="mt-8 w-full rounded-full bg-white px-4 py-3 text-black">
                                                                      Select Plan
                                                            </button>
                                                  </div>
                                        ))}
                              </div>
                    </section>
          );
}