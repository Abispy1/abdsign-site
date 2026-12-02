import DashboardShell from "@/components/dashboard/DashboardShell";
import Intro from "@/components/dashboard/Intro";
import TopicFolders from "@/components/dashboard/TopicFolders";
import ContactBand from "@/components/home/ContactBand";
import Experience from "@/components/home/Experience";
import SelectedWork from "@/components/home/SelectedWork";

export default function Home() {
  return (
    <DashboardShell isHome>
      <Intro />
      <TopicFolders />
      <SelectedWork contained={false} />
      <Experience contained={false} />
      <ContactBand contained={false} />
    </DashboardShell>
  );
}
