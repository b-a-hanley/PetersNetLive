import PetersNet from "./PetersNet/Config";
import Starter from "./Starter/Config"

export default function App() {
  const subdomain = window.location.host.split('.')[0];

  switch (subdomain) {
    case "starter": return <Starter />;
    default: return <PetersNet />;
  }
}