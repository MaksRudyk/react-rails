import { Button } from "@material-tailwind/react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import React, { useState } from "react";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@apollo/client";
import { CREATE_PODCAST_MUTATION } from "../../graphql/queries";

const validationSchema = Yup.object({
  title: Yup.string()
    .required("Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(255, "Title must be at most 255 characters"),
  description: Yup.string()
    .required("Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(500, "Description must be at most 500 characters"),
  userId: Yup.string().required("User ID is required"),
  audioFile: Yup.mixed()
    .required("Audio file is required")
    .test("fileSize", "File size is too large", (value) => {
      if (!value) return true;
      return value.size <= 100 * 1024 * 1024; // 100MB
    })
    .test("fileType", "Only audio files are allowed", (value) => {
      if (!value) return true;
      return value.type.startsWith("audio/");
    }),
});

export const GraphQLPodcastForm = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const [createPodcast, { loading: mutationLoading }] = useMutation(
    CREATE_PODCAST_MUTATION,
    {
      onCompleted: (data) => {
        if (data.createPodcast.errors.length === 0) {
          navigate(`/podcasts/${data.createPodcast.podcast.id}`);
        } else {
          setError(data.createPodcast.errors.join(", "));
        }
      },
      onError: (error) => {
        setError(error.message);
      },
    }
  );

  const initialValues = {
    title: "",
    description: "",
    userId: "1",
    audioFile: null,
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      setError(null);

      await createPodcast({
        variables: {
          input: {
            title: values.title,
            description: values.description,
            userId: values.userId,
            audioFile: values.audioFile,
          },
        },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleSubmit}>
      {({ isSubmitting, setFieldValue }) => (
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
            <label htmlFor="userId">User ID</label>
            <Field
              name="userId"
              type="text"
              className="input"
              placeholder="Enter user ID"
            />
            <ErrorMessage name="userId" component="div" />
          </div>

          <div>
            <label htmlFor="audioFile">Audio File (Required)</label>
            <Field name="audioFile">
              {({ form, meta }) => (
                <div>
                  <input
                    id="audioFile"
                    name="audioFile"
                    type="file"
                    className="input"
                    accept="audio/*"
                    onChange={(event) => {
                      const file = event.target.files[0];
                      setFieldValue("audioFile", file || null);
                    }}
                  />
                </div>
              )}
            </Field>
            <ErrorMessage name="audioFile" component="div" />
          </div>

          <Button
            className="submit-button"
            type="submit"
            loading={isSubmitting || mutationLoading}>
            {!(isSubmitting || mutationLoading) && "Create Podcast"}
          </Button>
        </Form>
      )}
    </Formik>
  );
};
