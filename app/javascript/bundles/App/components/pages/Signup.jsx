import React from "react";
import { RegistrationForm } from "../auth/RegistrationForm";

export const Signup = () => {
  return <RegistrationForm minimumPasswordLength={6} />;
};
