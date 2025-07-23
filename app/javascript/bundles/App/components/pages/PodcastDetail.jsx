import {
  Spinner,
  Card,
  CardBody,
  Typography,
  Button,
  IconButton,
} from "@material-tailwind/react";
import {
  PlayIcon,
  UserIcon,
  CalendarIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { usePodcast } from "../hooks/usePodcast";
import { useAudio } from "../contexts/AudioContext";
import AudioPlayer from "react-h5-audio-player";
import "react-h5-audio-player/lib/styles.css";

export const PodcastDetail = () => {
  const { id } = useParams();
  const { podcast, loading, error, fetchPodcast } = usePodcast();
  const { playAudio } = useAudio();

  useEffect(() => {
    fetchPodcast(id);
  }, [id]);

  const handlePlay = () => {
    if (podcast && podcast.audio_file_url) {
      playAudio(podcast.audio_file_url, podcast);
    }
  };

  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <Spinner className="h-12 w-12" color="blue" />
        </div>
      ) : podcast ? (
        <div className="space-y-6">
          <Card className="overflow-hidden bg-gray-900 border-gray-800 text-white">
            <CardBody className="p-8">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                <div className="w-32 h-32 md:w-48 md:h-48 bg-gray-800 rounded-xl flex items-center justify-center">
                  <PlayIcon className="w-16 h-16 md:w-24 md:h-24 text-gray-400" />
                </div>

                <div className="flex flex-col justify-between">
                  <h1 className="h1 w-fit">{podcast.title}</h1>

                  <div className="flex items-center gap-3">
                    <div>
                      <Typography className="text-gray-300 font-medium">
                        Hosted by {podcast.user.name}
                      </Typography>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Button
                      size="lg"
                      variant="gradient"
                      onClick={handlePlay}
                      className="submit-button flex items-center gap-2 w-fit">
                      <PlayIcon className="w-5 h-5" />
                      Play
                    </Button>
                    <IconButton variant="outlined">
                      <HeartIcon className="w-4 h-4" />
                    </IconButton>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-gray-900 border-gray-800">
              <CardBody className="p-6">
                <h2 className="h2 text-left pb-4">Podcast Details</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <UserIcon className="w-5 h-5 text-gray-500" />
                    <div>
                      <Typography className="content-text">Host</Typography>
                      <Typography className="text-white font-medium">
                        {podcast.user.name}
                      </Typography>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <CalendarIcon className="w-5 h-5 text-gray-500" />
                    <div>
                      <Typography className="content-text">
                        Podcast ID
                      </Typography>
                      <Typography className="text-white font-medium">
                        #{podcast.id}
                      </Typography>
                    </div>
                  </div>
                </div>
              </CardBody>
            </Card>
            <Card className="bg-gray-900 border-gray-800">
              <CardBody className="p-6">
                <h2 className="h2 text-left pb-4">About This Podcast</h2>
                <Typography className="content-text leading-relaxed text-base">
                  {podcast.description}
                </Typography>
              </CardBody>
            </Card>
          </div>
        </div>
      ) : (
        <Card className="bg-gray-900 border-gray-800">
          <CardBody className="text-center py-12">
            <Typography variant="h4" color="red">
              Podcast Not Found
            </Typography>
            <Typography className="content-text mt-2">
              The podcast you're looking for doesn't exist or has been removed.
            </Typography>
          </CardBody>
        </Card>
      )}
    </>
  );
};
