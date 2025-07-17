import ReactOnRails from "react-on-rails";
import "../../assets/builds/tailwind.css";

import App from "../bundles/App/components/App";
import { BackgroundBeams } from "../bundles/App/components/ui/background-beams";
import { Navbar } from "../bundles/App/components/Navbar";
import { LoginForm } from "../bundles/App/components/auth/LoginForm";
import { RegistrationForm } from "../bundles/App/components/auth/RegistrationForm";

// This is how react_on_rails can see the App in the browser.
ReactOnRails.register({
  App,
  BackgroundBeams,
  Navbar,
  LoginForm,
  RegistrationForm,
});
