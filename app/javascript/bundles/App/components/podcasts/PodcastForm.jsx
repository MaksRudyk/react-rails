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
  audio_file: Yup.mixed()
    .required("Audio file is required")
    .test("fileSize", "File size is too large", (value) => {
      if (!value) return true;
      return value.size <= 100 * 1024 * 1024;
    })
    .test("fileType", "Only audio files are allowed", (value) => {
      if (!value) return true;
      return value.type.startsWith("audio/");
    }),
});

export const PodcastForm = () => {
  const navigate = useNavigate();
  const { createPodcast } = usePodcast();
  const [error, setError] = useState(null);
  const initialValues = {
    title: "",
    description: "",
    audio_file: null,
  };

  const handleSubmit = async (values) => {
    try {
      setError(null);

      const result = await createPodcast(values);

      if (result.success) {
        navigate(`/podcasts/${result.data.id}`);
      } else {
        setError(result.error);
      }
    } catch (error) {
      setError("Network error: " + error.message);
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
          <div>
            <label htmlFor="audio_file">Audio File (Required)</label>
            <Field name="audio_file">
              {({ form }) => (
                <div>
                  <input
                    id="audio_file"
                    name="audio_file"
                    type="file"
                    className="input"
                    accept="audio/*"
                    onChange={(event) => {
                      const file = event.target.files[0];
                      form.setFieldValue("audio_file", file || null);
                    }}
                  />
                  <small className="content-text">
                    Upload an audio file for your podcast (Max 100MB)
                  </small>
                </div>
              )}
            </Field>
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
