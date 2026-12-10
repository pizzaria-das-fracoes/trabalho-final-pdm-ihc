export type AdventureNodeKind = "lesson" | "special" | "final";

export type TrailNodeStatus = "locked" | "available" | "active" | "completed";

export const ADVENTURE_ROUTES = {
  adventureMap: "/adventure",
  lessonBase: "/lesson",
  arcade: "/arcade"
} as const;

export const withAdventureOrigin = (route: string, origin = "adventure"): string =>
  route.includes("?") ? `${route}&origin=${origin}` : `${route}?origin=${origin}`;

export const getAdventureNodeKind = (id: string, route: string): AdventureNodeKind => {
  if (id === "arcade") return "final";
  if (!route.startsWith("/lesson/")) return "special";
  return "lesson";
};
