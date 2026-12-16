import { defineHomeOSApp } from "../framework/types";

export default defineHomeOSApp({
  id: "lights",
  name: "Lights",
  description: "Lighting and ambience",
  icon: "mdi:lightbulb",
  iconTheme: { foreground: "#fff6bc", gradientStart: "#ffd43b", gradientEnd: "#ff9f0a", shadow: "#70450055", glyphShadow: "#8b570052" },
  domains: ["light"],
  phase: 4,
  kind: "app",
  load: () => import("./LightsApp").then((module) => ({ default: module.LightsApp })),
});
