import { DefaultBanner } from "../../components/Text";
import { churchName } from "../Config";

export default function Banner({children}) {
  return (
    <DefaultBanner churchName={churchName}>{children}</DefaultBanner>
  );
}