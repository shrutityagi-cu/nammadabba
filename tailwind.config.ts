import type { Config } from "tailwindcss";

const config: Config = {
          darkMode: ["class"],
          content: [
                    "./app/**/*.{js,ts,jsx,tsx,mdx}",
                    "./components/**/*.{js,ts,jsx,tsx,mdx}",
                    "./pages/**/*.{js,ts,jsx,tsx,mdx}"
          ],
          theme: {
                    extend: {
                              colors: {
                                        background: "#0A0A0A",
                                        surface: "#111111",
                                        border: "#222222",
                                        text: "#FFFFFF",
                                        accent: "rgba(255,255,255,0.08)"
                              },
                              boxShadow: {
                                        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 12px 40px rgba(0,0,0,0.6)"
                              },
                              keyframes: {
                                        float: {
                                                  "0%": { transform: "translateY(0px)" },
                                                  "50%": { transform: "translateY(-10px)" },
                                                  "100%": { transform: "translateY(0px)" }
                                        },
                                        fadeUp: {
                                                  "0%": { opacity: "0", transform: "translateY(10px)" },
                                                  "100%": { opacity: "1", transform: "translateY(0px)" }
                                        }
                              },

                              animation: {
                                        float: "float 6s ease-in-out infinite",
                                        fadeUp: "fadeUp 0.6s ease-out both"
                              }
                    }
          },
          plugins: [require("tailwindcss-animate")]
};

export default config;

