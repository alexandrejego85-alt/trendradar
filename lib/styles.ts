import type { Category, Platform } from "@/types/trend";

export function platformBadgeClass(platform: Platform) {
  const styles: Record<Platform, string> = {
    TikTok: "border-pink-400/30 bg-pink-400/10 text-pink-200",
    YouTube: "border-red-400/30 bg-red-400/10 text-red-200",
    Reddit: "border-orange-400/30 bg-orange-400/10 text-orange-200",
    "Google Trends": "border-sky-400/30 bg-sky-400/10 text-sky-200",
    "Hacker News": "border-amber-400/30 bg-amber-400/10 text-amber-200"
  };

  return styles[platform];
}

export function categoryBadgeClass(category: Category) {
  const styles: Record<Category, string> = {
    fitness: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
    AI: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
    lifestyle: "border-violet-400/30 bg-violet-400/10 text-violet-200",
    business: "border-amber-400/30 bg-amber-400/10 text-amber-200",
    meme: "border-fuchsia-400/30 bg-fuchsia-400/10 text-fuchsia-200",
    sport: "border-lime-400/30 bg-lime-400/10 text-lime-200",
    fashion: "border-rose-400/30 bg-rose-400/10 text-rose-200",
    "AI / Tech": "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
    "Social Media": "border-pink-400/30 bg-pink-400/10 text-pink-200",
    Business: "border-amber-400/30 bg-amber-400/10 text-amber-200",
    Fitness: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
    Sport: "border-lime-400/30 bg-lime-400/10 text-lime-200",
    Fashion: "border-rose-400/30 bg-rose-400/10 text-rose-200",
    Entertainment: "border-purple-400/30 bg-purple-400/10 text-purple-200",
    News: "border-sky-400/30 bg-sky-400/10 text-sky-200",
    Lifestyle: "border-violet-400/30 bg-violet-400/10 text-violet-200"
  };

  return styles[category];
}
