import type { Project } from "@/types/project";

export const projects: Project[] = [
  {

    id: "p-gojek",
    title: "Road & Location Mapping for Gojek Application",
    summary:
      "Improved road routes, object locations, and area coverage for the Gojek application.",
    tech: [
      "QGIS",
      "JOSM",
      "Cartography Portal",
      "Google Maps Platform",
      "JIRA",
    ],
    image: "/projects/project1.png",
    url: "#",
  },
  {
    id: "p-pln",
    title: "Mapping, data collection and processing of PLN assets",
    summary:
      "Mapping and recording tens of thousands of PLN asset data.",
    tech: [
      "ArcGIS", 
      "QGIS", 
      "Mergin Maps"],
    image: "/projects/project2.png",
    url: "#",
  },
  {
    id: "p-polaagung",
    title: "Aeklatong Road Construction (Sumatera Utara)",
    summary:
      "Assisted hydrologists in road construction hydrology tasks.",
    tech: ["AutoCAD", "ArcGIS", "HEC-RAS"],
    image: "/projects/projec3.png",
    url: "#",
  },
];
