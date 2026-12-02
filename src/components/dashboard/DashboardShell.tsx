import type { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";
import ProfileSidebar from "@/components/dashboard/ProfileSidebar";
import TopBar from "@/components/dashboard/TopBar";

/**
 * Dashboard layout: sticky profile sidebar on the left (≥1024px), main column on the right.
 *
 * Homepage (isHome): on "fit" screens (≥1024px wide and ≥680px tall) the whole page is
 * exactly one screen: the right column is a flex column and the folders take the leftover
 * height. On mobile it's a normal scrolling page with a simple footer at the end.
 *
 * Topic pages: the sidebar stays put while the right column scrolls, footer at the end.
 */
export default function DashboardShell({
  isHome = false,
  children,
}: {
  isHome?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1600px] flex-1 px-4 pt-4 pb-6 sm:px-6 lg:grid lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start lg:gap-6 lg:p-6 ${isHome ? "fit:h-dvh fit:overflow-hidden" : ""}`}
    >
      <ProfileSidebar isHome={isHome} className={isHome ? "" : "hidden lg:flex"} />

      <div
        className={`flex min-w-0 flex-col gap-6 ${isHome ? "mt-6 lg:mt-0 fit:h-[calc(100dvh-3rem)] fit:min-h-0" : ""}`}
      >
        <TopBar showOnMobile={isHome} />
        <main className={`min-w-0 ${isHome ? "fit:flex fit:min-h-0 fit:flex-1 fit:flex-col" : ""}`}>
          {children}
        </main>
        {isHome ? (
          <div className="lg:hidden">
            <SiteFooter variant="card" />
          </div>
        ) : (
          <SiteFooter variant="card" />
        )}
      </div>
    </div>
  );
}
