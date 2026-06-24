export default function DeliverySlots() {
          const slots = [
                    "12:00 PM - 1:00 PM",
                    "1:00 PM - 2:00 PM",
                    "7:00 PM - 8:00 PM",
                    "8:00 PM - 9:00 PM"
          ];

          return (
                    <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
                              <h2 className="mb-6 text-2xl font-bold">
                                        Delivery Slots
                              </h2>

                              <div className="grid gap-4 md:grid-cols-2">
                                        {slots.map((slot) => (
                                                  <div
                                                            key={slot}
                                                            className="rounded-2xl border border-white/10 p-4"
                                                  >
                                                            {slot}
                                                  </div>
                                        ))}
                              </div>
                    </div>
          );
}