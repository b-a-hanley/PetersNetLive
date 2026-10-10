import { DefaultBanner } from "../../components/Text";
import { churchName } from "../Config";

export function Banner({children}) {
  return (
    <DefaultBanner churchName={churchName}>{children}</DefaultBanner>
  );
}