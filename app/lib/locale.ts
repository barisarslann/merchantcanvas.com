import { usePathname } from "next/navigation";

export type SiteLocale = "en" | "tr";

/** Pages under /tr/ are Turkish; every other page is English. */
export function useSiteLocale(): SiteLocale {
  return usePathname()?.startsWith("/tr/") ? "tr" : "en";
}
