import SiteHeader from "@/components/SiteHeader";

// Dashboard pages (home, topics): the sidebar + top bar replace the header on desktop.
// The header stays on mobile for the menu. The footer lives inside DashboardShell.
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader className="lg:hidden" />
      <div className="flex flex-1 flex-col">{children}</div>
    </>
  );
}
