import Hero from "./shared/components/Hero";
import Story from "./shared/components/Story";
import Iluminr from "./shared/components/Iluminr";
import SideQuests from "./shared/components/SideQuests";
import Toolkit from "./shared/components/Toolkit";

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Iluminr />
      <SideQuests />
      <Toolkit />
    </>
  );
}
