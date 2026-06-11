export default function Footer() {
          return (
                    <footer className="border-t border-white/10 py-12">
                              <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row">
                                        <div>
                                                  <h3 className="text-xl font-semibold">
                                                            Namma Dabba
                                                  </h3>

                                                  <p className="mt-2 text-white/50">
                                                            Fresh home-cooked meals delivered to endless corporate mazdoors DAILY.
                                                  </p>
                                        </div>

                                        <div className="flex gap-6 text-white/60">
                                                  <a href="#">Plans</a>
                                                  <a href="#">Products</a>
                                                  <a href="#">Contact</a>
                                                  <a href="#">Privacy</a>
                                        </div>
                              </div>
                    </footer>
          );
}