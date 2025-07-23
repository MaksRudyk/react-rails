import React, { useEffect, useState } from "react";
import { usePodcast } from "../hooks/usePodcast";
import {
  Spinner,
  Alert,
  Card,
  CardBody,
  Typography,
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
} from "@material-tailwind/react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { PodcastItem } from "./PodcastItem";
import { Link } from "react-router-dom";

export const PodcastList = ({ onEdit, onDelete, showCreateButton = true }) => {
  const { podcasts, loading, error, fetchPodcasts } = usePodcast();

  useEffect(() => {
    fetchPodcasts();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner className="h-12 w-12" color="blue" />
      </div>
    );
  }

  if (error) {
    return (
      <Alert color="red" className="mb-4">
        Error: {error}
      </Alert>
    );
  }

  if (!podcasts || podcasts.length === 0) {
    return (
      <Card className="bg-gray-900 border-gray-800">
        <CardBody className="text-center py-12">
          <Typography variant="h5" className="text-white mb-2">
            No podcasts found
          </Typography>
          <Typography className="content-text mb-4">
            Create your first podcast to get started
          </Typography>
          {showCreateButton && (
            <Link
              to="/podcasts/new"
              className="submit-button gap-1"
              color="blue">
              <PlusIcon className="w-5 h-5" />
              Create Podcast
            </Link>
          )}
        </CardBody>
      </Card>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {podcasts.map((podcast) => (
          <PodcastItem key={podcast.id} podcast={podcast} />
        ))}
      </div>
    </>
  );
};
