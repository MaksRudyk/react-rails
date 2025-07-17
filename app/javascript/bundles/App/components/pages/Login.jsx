import React from "react";
import { LoginForm } from "../auth/LoginForm";

export const Login = () => {
  return <LoginForm sessionPath="/api/login" />;
};
