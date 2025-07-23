import React, { useState } from "react";
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Typography,
} from "@material-tailwind/react";
import { PlusIcon } from "@heroicons/react/24/outline";
import { PodcastList } from "../podcasts/PodcastList";
import { PodcastForm } from "../podcasts/PodcastForm";

export const PodcastsMainPage = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingPodcast, setEditingPodcast] = useState(null);

  const handleCreateSuccess = (newPodcast) => {
    setShowCreateForm(false);
    setEditingPodcast(null);
    // List will automatically refresh via the hook
  };

  const handleEdit = (podcast) => {
    setEditingPodcast(podcast);
    setShowCreateForm(true);
  };

  const handleDelete = (podcastId) => {
    // Handle delete logic here
    console.log("Deleting podcast:", podcastId);
  };

  const handleCloseForm = () => {
    setShowCreateForm(false);
    setEditingPodcast(null);
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-gray-900 to-black py-16">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-center md:text-left mb-8 md:mb-0">
              <h1 className="h1">Podcast Library</h1>
              <Typography className="content-text text-lg max-w-2xl">
                Discover, create, and manage your favorite podcasts all in one
                place
              </Typography>
            </div>

            <Button
              onClick={() => setShowCreateForm(true)}
              className="submit-button flex items-center gap-2"
              size="lg">
              <PlusIcon className="w-5 h-5" />
              Create New Podcast
            </Button>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="container mx-auto px-4 py-12">
        <PodcastList
          onEdit={handleEdit}
          onDelete={handleDelete}
          showCreateButton={false}
        />
      </div>

      {/* Create/Edit Podcast Dialog */}
      <Dialog
        open={showCreateForm}
        handler={handleCloseForm}
        size="lg"
        className="bg-gray-900 text-white">
        <DialogHeader className="text-white border-b border-gray-700">
          {editingPodcast ? "Edit Podcast" : "Create New Podcast"}
        </DialogHeader>

        <DialogBody className="space-y-4">
          <PodcastForm
            podcast={editingPodcast}
            onSuccess={handleCreateSuccess}
          />
        </DialogBody>

        <DialogFooter className="border-t border-gray-700">
          <Button
            variant="text"
            color="gray"
            onClick={handleCloseForm}
            className="mr-1">
            Cancel
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
};
