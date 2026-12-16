import { defineHomeOSApp } from "../framework/types";

export default defineHomeOSApp({
  id: "climate",
  name: "Climate",
  description: "Temperature and comfort",
  icon: "mdi:air-conditioner",
  iconTheme: { foreground: "#fff8f0", gradientStart: "#ffbc76", gradientEnd: "#e45f56", shadow: "#6b292755", glyphShadow: "#7a261e4d" },
  domains: ["climate", "fan"],
  phase: 4,
  kind: "app",
  load: () => import("./ClimateApp").then((module) => ({ default: module.ClimateApp })),
});
