import ReactOnRails from "react-on-rails";

import { LoginForm } from "../bundles/App/components/auth/LoginForm.jsx";
import { RegistrationForm } from "../bundles/App/components/auth/RegistrationForm.jsx";

// Register the components so they can be used in Rails views
ReactOnRails.register({
  LoginForm,
  RegistrationForm,
});
