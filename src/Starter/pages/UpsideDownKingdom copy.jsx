import { Banner } from "../sections/Banner";
import { Page } from "../../components/Section";
import { FooterButtons } from "../../components/Button";
import Video from "../../components/Video";
export default function UpsideDownKingdom() {
  return (
    <Page>
        <Banner>The Upside Down Kingdom of God</Banner>
        <Video
            videoArray={[  
                { title: "Intro", id:"qmO7c4TQwQ4"},
                { title: "First Miracle on its Head", id:"yYONwNg6myQ"}, 
                { title: "The Poor in Spirit", id: "29h7IWOVGtM" },
                { title: "Weak is Strong", id: "OKN0oCN54yY" },
            ]}
        />
        <FooterButtons
            buttonArray={[
                { text: "Our Team", href: "/ben-hanley" },
                { text: "Contact Us", href: "/contact-us" }
            ]}
        />
    </Page>
  );
}