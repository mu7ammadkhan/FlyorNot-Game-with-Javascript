import Hero from "@/app/components/Hero"
import Howtoplay from "@/app/components/Howtoplay"
import WhyYouWillLoveIt from "@/app/components/WhyYouWillLoveIt";
import Features from "./features/page";
import PerfectFor from "@/app/components/PerfectFor";
import Screenshots from "./components/Screenshots";
import ReadyToPlay from "./components/ReadyToPlay";
import Inco from "./components/Inco";


export default function Home() {
  return (
    <div>
      <Hero/>
      <Howtoplay/>
      <WhyYouWillLoveIt/>
      <Features/>
      <PerfectFor/>
      <Screenshots/>
      <ReadyToPlay/>
      
    </div>
  );
}
