export const staticLocalizedRoutes = [
  "",
  "/about",
  "/areas",
  "/values",
  "/partners",
  "/career",
  "/contact",
  "/imprint",
  "/privacy",
] as const;

const companyPlaceholderRoutes = [
  "mvz-hausarzt-facharzt",
  "nabiota-clinics-germany",
  "nabiota-diagnostics",
  "nabiota-homecare",
  "nabiota-medical-recruitment",
  "nabiota-real-estate",
  "nabiota-rehabilitation",
  "nabiota-sanitaetshaus",
] as const;

const unprefixedDefaultRouteRoots = new Set([
  ...staticLocalizedRoutes
    .filter((route) => route.length > 0)
    .map((route) => route.replace(/^\//, "").split("/")[0]),
  ...companyPlaceholderRoutes,
]);

export function hasUnprefixedDefaultRoute(route: string): boolean {
  const firstSegment = route.trim().replace(/^\/+|\/+$/g, "").split("/")[0];
  return !firstSegment || unprefixedDefaultRouteRoots.has(firstSegment);
}
