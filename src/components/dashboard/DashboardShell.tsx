import type { ReactNode } from "react";
import SiteFooter from "@/components/SiteFooter";
import ProfileSidebar from "@/components/dashboard/ProfileSidebar";
import TopBar from "@/components/dashboard/TopBar";

/**
 * Dashboard layout: sticky profile sidebar on the left (≥1024px),
 * scrolling main column on the right with the top bar and footer.
 * On the homepage the sidebar and stats also show on mobile, as a profile card.
 */
export default function DashboardShell({
  isHome = false,
  children,
}: {
  isHome?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[1600px] flex-1 px-4 pt-4 pb-6 sm:px-6 lg:grid lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start lg:gap-6 lg:p-6">
      <ProfileSidebar isHome={isHome} className={isHome ? "" : "hidden lg:flex"} />

      <div className={`flex min-w-0 flex-col gap-6 ${isHome ? "mt-6 lg:mt-0" : ""}`}>
        <TopBar showOnMobile={isHome} />
        <main className="min-w-0">{children}</main>
        <SiteFooter variant="card" />
      </div>
    </div>
  );
}
