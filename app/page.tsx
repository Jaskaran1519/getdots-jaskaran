import SearchAccordion from "./components/SearchAccordion";
import AppBackground from "./components/AppBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-neutral-100 flex items-center justify-center p-4">
      <AppBackground />
      <SearchAccordion />
    </main>
  );
}
