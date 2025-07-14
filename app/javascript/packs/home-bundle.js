import ReactOnRails from "react-on-rails";
import "../../assets/builds/tailwind.css";

import Home from "../bundles/Home/components/Home";
import { BackgroundBeams } from "../bundles/Home/components/ui/background-beams";

// This is how react_on_rails can see the Home in the browser.
ReactOnRails.register({
  Home,
  BackgroundBeams
});
