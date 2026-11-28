import { Monitor, Armchair, Cable, Coffee, LayoutGrid } from "lucide-react";

export const CATEGORIES = [
  {
    id: "All",
    name: "All Products",
    description: "Complete catalog across all departments",
    icon: LayoutGrid,
  },
  {
    id: "Electronics",
    name: "Electronics",
    description: "Monitors, keyboards, mice & audio gear",
    icon: Monitor,
  },
  {
    id: "Workspace",
    name: "Workspace",
    description: "Ergonomic chairs, lighting & desk shelves",
    icon: Armchair,
  },
  {
    id: "Accessories",
    name: "Accessories",
    description: "Thunderbolt docks, chargers & desk mats",
    icon: Cable,
  },
  {
    id: "Nutrition",
    name: "Nutrition",
    description: "Clean brain fuel, matcha & protein blends",
    icon: Coffee,
  },
] as const;
