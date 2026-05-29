import ScrollZoomSectionAlt from "../components/ScrollZoomSectionAlt";
import PlatformSection from "../components/PlatformSection";
import ScenariosSection from "../components/ScenariosSection";
import HideOnScrollNav from "../components/HideOnScrollNav";

export default function Resources() {
  return (
    <main className="w-full">
      <HideOnScrollNav />

      {/* All content in one scroll-driven sticky container */}
      <ScrollZoomSectionAlt />
      <PlatformSection />
      <ScenariosSection />
    </main>
  );
}
