export default function DashboardPage() {
          return (
                    <main className="min-h-screen bg-black text-white p-8">
                              <h1 className="text-4xl font-bold mb-8">
                                        Dashboard
                              </h1>

                              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                                                  <p className="text-white/60">Current Plan</p>
                                                  <h2 className="mt-3 text-2xl font-bold">
                                                            Professional
                                                  </h2>
                                        </div>

                                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                                                  <p className="text-white/60">Trial Remaining</p>
                                                  <h2 className="mt-3 text-2xl font-bold">
                                                            5 Days
                                                  </h2>
                                        </div>

                                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                                                  <p className="text-white/60">Lunch Slot</p>
                                                  <h2 className="mt-3 text-2xl font-bold">
                                                            12:00 PM - 1:00 PM
                                                  </h2>
                                        </div>

                                        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                                                  <p className="text-white/60">Dinner Slot</p>
                                                  <h2 className="mt-3 text-2xl font-bold">
                                                            7:00 PM - 8:00 PM
                                                  </h2>
                                        </div>

                              </div>

                              <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-8">
                                        <h2 className="text-2xl font-bold">
                                                  Next Delivery
                                        </h2>

                                        <p className="mt-4 text-white/60">
                                                  Executive Lunch Box
                                        </p>

                                        <p className="mt-2">
                                                  Tomorrow • 12:30 PM
                                        </p>
                              </div>

                              <div className="mt-8 flex gap-4">
                                        <button className="rounded-full bg-white px-6 py-3 text-black">
                                                  Pause Subscription
                                        </button>

                                        <button className="rounded-full border border-white/10 px-6 py-3">
                                                  Change Slot
                                        </button>
                              </div>
                    </main>
          );
}