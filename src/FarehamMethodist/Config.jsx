import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Header from "./sections/Header";
import Footer from "./sections/Footer";
import Home from "./pages/Home";
import OurStory from "./pages/OurStory";
import OurTeam from "./pages/OurTeam";
import ContactUs from "./pages/ContactUs";
import EventsCarousel from "../components/Carousel"
import Streams from "./pages/ChurchOnline";
import Error from "./pages/Error";
import Bookings from "./pages/Bookings";
import ChurchOnline from "./pages/ChurchOnline";
import UpsideDownKingdom from "./pages/WalkingCloser";
import Calendar from "./pages/Calendar";
import EventAdd from "./pages/EventAdd";
import OurVision from "./pages/OurVision";

export const churchName = "F";
export const email = "benhanley321@gmail.com";
export const telephone = "07445535292";
export const colour = "Green";
export const ImgPath = "../../../public/assets/FarehamMethodist/";

export default function StPeterStPaulFareham() {
  return (
    <Router> 
      <head>
        <title>Portsmouth Methodist Church</title>
        <meta
          name="description"
          content="Affordable church website design and Christian web development - Mobile-friendly sites built to support ministries and grow God's Kingdom. "
        />
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" type="image/x-icon" href="/public/assets/FarehamMethodist/Logo.png" />
        <link rel="stylesheet" href={"/assets/css/"+colour+".css"}/>
        <link rel="stylesheet" href="/public/assets/css/General.css" />
      </head>
      <Header
        buttonArray={[
          {
            text: "About",
            children: [
              { text: "Our Story", path: "/our-story" },
              { text: "Our Vision", path: "/our-vision" },
              { text: "Our Team", path: "/our-team" },
            ],
          },
          {
            text: "Events",
            children: [
              { text: "Sundays", path: "/sundays" },
              { 
                text: "Youth", 
                children:  [
                  { text: "Junior Fun Church", path: "/events" },
                  { text: "Messy Church", path: "/sundays" },   
                  { text: "Brownies", path: "/sundays" },                  
                ]
              }, 
              { text: "House Groups", path: "/house-groups" },
              { text: "Prayer", path: "/prayer" }, 
              { text: "Parent and Toddlers", path: "/parent-and-toddler" }, 
              { text: "Mini-Market", path: "/mini-market" },
              { text: "Coffee Center", path: "/coffee-center" },
              { text: "Tuesday Ladies", path: "/tuesday-ladies" },
              { text: "Lunch club", path: "/lunch-club" },
              { text: "Church Band", path: "/church-band" },
              { text: "Banner group", path: "/banner-group" },
              { text: "Flower Ministry", path: "/flower-ministry" },
            ],
          },
           
          { text: "Calendar", path: "/calendar" },

          { text: "Streams", path: "/online" },
          {
            text: "Life Events",
            children: [
              { text: "Baptism & confirmations", path: "/events" },
              { text: "Thanksgivings", path: "/sundays" },
              { text: "Weddings", path: "/youth" },
              { text: "Funerals", path: "/youth" },
            ],
          }, 
          { text: "Bookings", path: "/bookings" }, 
          { text: "Partners", path: "/bookings" }, 
          { text: "Focus Magazine", path: "/bookings" }, 
          { text: "Gallery", path: "/online" },
          { text: "Contact Us", path: "/contact-us", cta: true }
        ]}
      />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/our-team" element={<OurTeam />} />
          <Route path="/our-vision" element={<OurVision />} />
          <Route path="/contact-us" element={<ContactUs />} /> 
          <Route path="/upside-down-kingdom" element={<UpsideDownKingdom />} />
          <Route path="/calendar" element={<Calendar/>} /> 
          <Route path="/calendar/add" element={<EventAdd />} />
          <Route path="/events" element={<Calendar/>} />
          <Route path="/events/add" element={<EventAdd />} />
          <Route path="/streams" element={<Streams />} />
          <Route path="/bookings" element={<Bookings />} />
          <Route path="/online" element={<ChurchOnline />} />
          <Route path="*" element={<Error />} />
        </Routes>
      </main>
      <Footer
        buttonArray={[
          { text: "Pastoral Care", path: "/" },
          { text: "Privacy Policy", path: "/our-story" },
          { text: "Safeguarding", path: "/our-team" },
          { text: "Finance", path: "/bookings" }, 
          { text: "Partners", path: "/bookings" },
          { text: "Contact Us", path: "/contact-us" },
        ]}
      />
    </Router>
  );
}