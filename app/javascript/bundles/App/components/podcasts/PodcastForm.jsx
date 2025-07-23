import { Button } from "@material-tailwind/react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useState } from "react";
import * as Yup from "yup";
import { usePodcast } from "../hooks/usePodcast";
import { useNavigate } from "react-router-dom";

const validationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(255, "Title must be at most 255 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must be at most 1000 characters"),
});

export const PodcastForm = () => {
  const navigate = useNavigate();
  const { createPodcast } = usePodcast();
  const [error, setError] = useState(null);
  const initialValues = {
    title: "",
    description: "",
  };

  const handleSubmit = async (values) => {
    const result = await createPodcast(values);
    if (result.success) {

      navigate(`/podcasts/${result.data.id}`);
    } else {
      setError(result.error);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}>
      {({ isSubmitting }) => (
        <Form className="form">
          {error && <div className="error">{error}</div>}
          <div>
            <label htmlFor="title">Title</label>
            <Field
              name="title"
              type="text"
              className="input"
              placeholder="Enter podcast title"
            />
            <ErrorMessage name="title" component="div" />
          </div>
          <div>
            <label htmlFor="description">Description</label>
            <Field
              name="description"
              as="textarea"
              className="input"
              placeholder="Enter podcast description"
            />
            <ErrorMessage name="description" component="div" />
          </div>
          <Button
            className="submit-button"
            type="submit"
            loading={isSubmitting}>
            {!isSubmitting && "Create Podcast"}
          </Button>
        </Form>
      )}
    </Formik>
  );
};
