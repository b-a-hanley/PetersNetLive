import { Banner } from "../sections/Banner";
import { Page } from "../../components/Section";
import { FooterButtons } from "../../components/Button";
import Video from "../../components/Video";
export default function WalkingCloser() {
  return (
    <Page>
        <Banner>Walking closer with God</Banner>
        <Video
            videoArray={[  
                { title: "Getting started in the life planned for us", id:"ngFD_jWohjQ"},
                { title: "Discipline 2: Study", id:"yYONwNg6myQ"}, 
                { title: "Discipline of Guidance", id: "29h7IWOVGtM" },
                { title: "From being informed to being transformed", id: "OKN0oCN54yY" },
                { title: "The Blessing", id: "29h7IWOVGtM" },
                { title: "Is there power in the kingdom of God", id: "OKN0oCN54yY" }           ]}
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