import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "@material-tailwind/react";

const validationSchema = Yup.object({
  name: Yup.string().required("Full name is required"),
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  passwordConfirmation: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Password confirmation is required"),
});

export const RegistrationForm = ({ minimumPasswordLength = 6 }) => {
  const navigate = useNavigate();
  const { signup, loading, isSignedIn } = useAuth();

  useEffect(() => {
    if (isSignedIn) {
      navigate("/");
    }
  }, [isSignedIn, navigate]);

  if (isSignedIn) {
    return null;
  }

  const initialValues = {
    name: "",
    email: "",
    password: "",
    passwordConfirmation: "",
  };

  const handleSubmit = async (values, { setSubmitting, setStatus }) => {
    setStatus(null);

    const result = await signup(values.name, values.email, values.password);

    if (result.success) {
      navigate("/dashboard");
    } else {
      setStatus(result.error);
    }

    setSubmitting(false);
  };

  return (
    <div className="auth-container">
      <h1 className="h1">Create your account</h1>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}>
        {({ errors, isSubmitting }) => (
          <Form className="auth-form">
            {errors.length > 0 && (
              <div className="auth-errors">
                <ul>
                  {errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="auth-field-group">
              <div>
                <label htmlFor="name">Full Name</label>
                <Field
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="auth-input-single"
                  placeholder="Enter your full name"
                  autoFocus
                />
                <ErrorMessage
                  name="name"
                  component="div"
                  className="auth-field-error"
                />
              </div>

              <div>
                <label htmlFor="email">Email address</label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="auth-input-single"
                  placeholder="Enter your email"
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="auth-field-error"
                />
              </div>

              <div>
                <label htmlFor="password">Password</label>
                <Field
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  className="auth-input-single"
                  placeholder={`Minimum ${minimumPasswordLength} characters`}
                />
                <ErrorMessage
                  name="password"
                  component="div"
                  className="auth-field-error"
                />
              </div>

              <div>
                <label htmlFor="passwordConfirmation">Confirm Password</label>
                <Field
                  id="passwordConfirmation"
                  name="passwordConfirmation"
                  type="password"
                  autoComplete="new-password"
                  className="auth-input-single"
                  placeholder="Confirm your password"
                />
                <ErrorMessage
                  name="passwordConfirmation"
                  component="div"
                  className="auth-field-error"
                />
              </div>
            </div>

            <div>
              <Button
                className="auth-submit-button"
                type="submit"
                loading={isSubmitting}>
                {!isSubmitting && "Create account"}
              </Button>
            </div>

            <div className="auth-links">
              <div className="auth-link">
                <Link to="/login">Already have an account? Sign in</Link>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

RegistrationForm.propTypes = {
  registrationPath: PropTypes.string.isRequired,
  minimumPasswordLength: PropTypes.number,
};
