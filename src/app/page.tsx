import { Hero } from "@/components/sections/Hero";
import { Bio } from "@/components/sections/Bio";
import { Research } from "@/components/sections/Research";
import { Timeline } from "@/components/sections/Timeline";
import { Publications } from "@/components/sections/Publications";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <Bio />
      <Research />
      <Timeline />
      <Publications />
      <Contact />
    </div>
  );
}
