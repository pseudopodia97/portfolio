import Hero from "./shared/components/Hero";
import Story from "./shared/components/Story";
import Iluminr from "./shared/components/Iluminr";
import Services from "./shared/components/Services";
import CaseStudies from "./shared/components/CaseStudies";
import OpenSource from "./shared/components/OpenSource";
import Toolkit from "./shared/components/Toolkit";

export default function Home() {
  return (
    <>
      <Hero />
      <Services />
      <CaseStudies />
      <Story />
      <Iluminr />
      <OpenSource />
      <Toolkit />
    </>
  );
}
