
import ImageCarousel from "../../components/ImageCarousel";
import { Divider, Hero, HeroDiv, TextContent, Row } from "../../components/Section";
import { ImgPath } from "../Config";
import { Image } from "../sections/Image";

export default function Home() {
  return (
    <>  
      <ImageCarousel
        actionColour="#7CBF8E"
        imageArray={[
          {
            image: ImgPath+"Youth.png",
            title: "Welcome to Fareham Methodist",
          },
          {
            image: ImgPath+"cross.png",
            title: "Welcome to Fareham Methodist",
          },
          {
            image: ImgPath+"Beach.png",
            title: "Welcome to Fareham Methodist",
          },
          {
            image: ImgPath+"BouncyCastle.png",
            title: "Welcome to Fareham Methodist",
          },
          {
            image: ImgPath+"Craft.png",
            title: "Welcome to Fareham Methodist",
          },
          {
            image: ImgPath+"HolidayClub.png",
            title: "Welcome to Fareham Methodist",
          },
          {
            image: ImgPath+"Advent.png",
            title: "Welcome to Fareham Methodist",
          },
        ]
      }
      />
      <image path="Messy Church.png"></image>
    </>
  );
}