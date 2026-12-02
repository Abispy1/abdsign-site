import DashboardShell from "@/components/dashboard/DashboardShell";
import Intro from "@/components/dashboard/Intro";
import TopicFolders from "@/components/dashboard/TopicFolders";

// One-screen homepage: profile sidebar, top bar, intro and the topic folders.
// Selected work, Experience and Contact components still exist; they're just not rendered here.
export default function Home() {
  return (
    <DashboardShell isHome>
      <Intro />
      <TopicFolders />
    </DashboardShell>
  );
}
