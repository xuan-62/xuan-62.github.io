import { projects } from "./projects";
import { jobs } from "./experience";
import { education } from "./education";

export const timeline = [...projects, ...jobs, ...education].sort((a, b) => b.date.localeCompare(a.date));
export type Entry = (typeof timeline)[number];
export const categories = ["All", "Projects", "Work", "Education"] as const;
export type Category = (typeof categories)[number];

export function categoryOf(entry: Entry) {
  if ("company" in entry) return "Work";
  if ("school" in entry) return "Education";
  return "Projects";
}
