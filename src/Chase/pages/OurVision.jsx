import OurVisionSection from "../sections/OurVisionSection";
import { FooterButtons } from "../../components/Button";
import { Page } from "../../components/Section";
import { Banner } from "../sections/Banner";

export default function OurVision() {
  return (
    <Page>
      <Banner>Our Vision:</Banner>
      <OurVisionSection />
      <FooterButtons
        buttonArray={[
          { text: "Our Team", href: "/our-team" },
          { text: "Our Story", href: "/our-story" }
        ]}
      />
    </Page>
  );
}