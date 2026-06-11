export default function Testimonials() {
          const reviews = [
                    {
                              name: "Rahul Sharma",
                              role: "Software Engineer",
                              review:
                                        "Namma Dabba saved me hours every week. Lunch arrives exactly on time."
                    },
                    {
                              name: "Priya Nair",
                              role: "MBA Student",
                              review:
                                        "Affordable, healthy and way better than ordering food every day."
                    },
                    {
                              name: "Arjun Mehta",
                              role: "Consultant",
                              review:
                                        "The pause subscription feature is perfect for frequent travel."
                    }
          ];

          return (
                    <section className="mx-auto max-w-7xl px-6 py-28">
                              <div className="mb-16 text-center">
                                        <h2 className="text-4xl font-bold md:text-5xl">
                                                  Loved by Busy Professionals
                                        </h2>
                              </div>

                              <div className="grid gap-8 md:grid-cols-3">
                                        {reviews.map((review) => (
                                                  <div
                                                            key={review.name}
                                                            className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
                                                  >
                                                            <p className="mb-6 text-white/70">
                                                                      "{review.review}"
                                                            </p>

                                                            <h3 className="font-semibold">
                                                                      {review.name}
                                                            </h3>

                                                            <p className="text-sm text-white/50">
                                                                      {review.role}
                                                            </p>
                                                  </div>
                                        ))}
                              </div>
                    </section>
          );
}