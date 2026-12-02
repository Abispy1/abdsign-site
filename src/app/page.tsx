import About from "@/components/home/About";
import ContactBand from "@/components/home/ContactBand";
import Experience from "@/components/home/Experience";
import Hero from "@/components/home/Hero";
import SelectedWork from "@/components/home/SelectedWork";
import Stats from "@/components/home/Stats";
import TopicsList from "@/components/home/TopicsList";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <Stats />
      <SelectedWork />
      <About />
      <TopicsList />
      <Experience />
      <ContactBand />
    </main>
  );
}
