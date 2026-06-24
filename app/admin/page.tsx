export default function AdminDashboard() {
          const stats = [
                    {
                              title: "Total Users",
                              value: "1,248"
                    },
                    {
                              title: "Active Subscriptions",
                              value: "873"
                    },
                    {
                              title: "Monthly Revenue",
                              value: "₹4.2L"
                    },
                    {
                              title: "Orders Today",
                              value: "326"
                    }
          ];

          return (
                    <main className="min-h-screen bg-black text-white p-8">
                              <div className="mx-auto max-w-7xl">
                                        <h1 className="mb-10 text-5xl font-bold">
                                                  Admin Dashboard
                                        </h1>

                                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                                                  {stats.map((stat) => (
                                                            <div
                                                                      key={stat.title}
                                                                      className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
                                                            >
                                                                      <p className="text-white/50">
                                                                                {stat.title}
                                                                      </p>

                                                                      <h2 className="mt-4 text-4xl font-bold">
                                                                                {stat.value}
                                                                      </h2>
                                                            </div>
                                                  ))}
                                        </div>
                              </div>
                    </main>
          );
}