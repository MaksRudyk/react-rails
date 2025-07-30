import React, { useEffect } from "react";
import PropTypes from "prop-types";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAuth } from "../contexts/AuthContext";
import { Button } from "@material-tailwind/react";
import { useDispatch } from "react-redux";
import { addNotification } from "../../store/slices/uiSlice";

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export const LoginForm = () => {
  const navigate = useNavigate();
  const { login, isSignedIn } = useAuth();
  const dispatch = useDispatch();

  useEffect(() => {
    if (isSignedIn) {
      navigate("/");
    }
  }, [isSignedIn, navigate]);

  if (isSignedIn) {
    return null;
  }

  const initialValues = {
    email: "",
    password: "",
  };

  const handleSubmit = async (values, { setSubmitting, setStatus }) => {
    setStatus(null);

    const result = await login(values.email, values.password);

    if (result.success) {
      navigate("/");
      dispatch(
        addNotification({
          message: "Login successful!",
          type: "success",
          duration: 3000,
        })
      );
    } else {
      setStatus(result.error);
    }

    setSubmitting(false);
  };

  return (
    <div className="auth-container">
      <h1 className="h1">Log in to your account</h1>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}>
        {({ isSubmitting, status }) => (
          <Form className="auth-form">
            {status && (
              <div className="auth-errors">
                <ul>
                  <li>{status}</li>
                </ul>
              </div>
            )}

            <div className="auth-fields">
              <div>
                <label htmlFor="email" className="auth-field-label">
                  Email address
                </label>
                <Field
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  className="auth-input-top"
                  placeholder="Email address"
                  autoFocus
                />
                <ErrorMessage
                  name="email"
                  component="div"
                  className="auth-field-error"
                />
              </div>
              <div>
                <label htmlFor="password" className="auth-field-label">
                  Password
                </label>
                <Field
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  className="auth-input-bottom"
                  placeholder="Password"
                />
                <ErrorMessage
                  name="password"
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
                {!isSubmitting && "Sign in"}
              </Button>
            </div>

            <div className="auth-links">
              <div className="auth-link">
                <Link to="/signup">Don't have an account? Sign up</Link>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

LoginForm.propTypes = {
  sessionPath: PropTypes.string.isRequired,
};
