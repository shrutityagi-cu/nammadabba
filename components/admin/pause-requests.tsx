export default function PauseRequests() {
          const requests = [
                    {
                              user: "Rahul Sharma",
                              from: "10 Jun",
                              to: "18 Jun"
                    },
                    {
                              user: "Priya Nair",
                              from: "15 Jun",
                              to: "20 Jun"
                    }
          ];

          return (
                    <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                              <h2 className="mb-6 text-2xl font-bold">
                                        Pause Requests
                              </h2>

                              {requests.map((request) => (
                                        <div
                                                  key={request.user}
                                                  className="mb-4 flex items-center justify-between rounded-2xl border border-white/10 p-4"
                                        >
                                                  <div>
                                                            <h3>{request.user}</h3>
                                                            <p className="text-sm text-white/50">
                                                                      {request.from} - {request.to}
                                                            </p>
                                                  </div>

                                                  <button className="rounded-full bg-white px-4 py-2 text-black">
                                                            Approve
                                                  </button>
                                        </div>
                              ))}
                    </div>
          );
}