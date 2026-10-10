import { Banner } from '../sections/Banner'
import { FooterButtons } from "../../components/Button";
import { Page, ProfileGrid } from '../../components/Section'
import { ImgPath } from '../Config';

export default function OurTeam() {
  return (
    <Page>
      <Banner>Our Team</Banner>
      <ProfileGrid
        profileArray={[
          {
            name: "Ben",
            role: "Pastor",
            desc: "Ben is the Pastor at SaintPetersNetChurch and leads our church.",
            photo: ImgPath+"Ray.png",
            buttonArray: [
                { text: "Contact me", path: "mailto:mission@church.com" },
                { text: "Ray's Story", path: "/ray" }
            ]
          },
          {
            name: "Susan",
            role: "Anna Chaplain",
            desc: "Susan offers spiritual support and companionship to the people of portsmouth.",
            photo: ImgPath+"Susan.png",
            buttonArray: [
              { text: "Contact me", path: "mailto:mission@church.com" },
              { text: "Find out more", path: "/susan" },  
            ]
          }
        ]}
      /> 
      <FooterButtons
        buttonArray={[
          { text: "Our Story", path: "/our-story" },
          { text: "Contact Us", path: "/contact-us" }
        ]}
      /> 
    </Page>
  );
}
