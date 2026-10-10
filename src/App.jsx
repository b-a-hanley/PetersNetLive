import PetersNet from "./PetersNet/Config";
import CourtFrog from "./CourtFrog/Config";
import PortsMethodist from "./PortsMethodist/Config";
import StGreggs from "./StGreggs/Config";
import FarehamMethodist from "./FarehamMethodist/Config";
import Chase from "./Chase/Config";

export default function App() {
  const subdomain = window.location.host.split('.')[0];

  switch (subdomain) {
    case "courtfrog": return <CourtFrog />;
    case "portsmethodist": return <PortsMethodist />;
    case "stgreggs": return <StGreggs />;
    case "farehammethodist": return <FarehamMethodist />;    
    case "chase": return <Chase />;
    default: return <PetersNet />;
  }
}