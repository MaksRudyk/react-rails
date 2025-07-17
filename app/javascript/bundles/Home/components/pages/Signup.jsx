import React from "react";
import { RegistrationForm } from "../../../App/components/auth/RegistrationForm";

export const Signup = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <RegistrationForm
        registrationPath="/api/signup"
        minimumPasswordLength={6}
      />
    </div>
  );
};
