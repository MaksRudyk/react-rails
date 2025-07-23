import React from "react";
import { Card, CardBody, Typography, Button } from "@material-tailwind/react";
import { PlayIcon, UserIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useAudio } from "../contexts/AudioContext";

export const PodcastItem = ({ podcast }) => {
  const { playAudio } = useAudio();

  const handlePlay = () => {
    if (podcast && podcast.audio_file_url) {
      playAudio(podcast.audio_file_url, podcast);
    }
  };
  return (
    <Card className="bg-gray-900 border-gray-800 hover:shadow-xl transition-shadow">
      <CardBody className="p-6">
        <Link to={`/podcasts/${podcast.id}`} className="block">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start space-x-4 flex-1">
              <div className="w-16 h-16 bg-gray-800 rounded-lg flex items-center justify-center shrink-0">
                <PlayIcon className="w-8 h-8 text-gray-400" />
              </div>

              <div className="flex-1 min-w-0">
                <Typography
                  variant="h6"
                  className="text-white mb-2 line-clamp-2">
                  {podcast.title}
                </Typography>

                <Typography className="content-text mb-3 line-clamp-3">
                  {podcast.description}
                </Typography>

                {podcast.user && (
                  <div className="flex items-center text-sm text-gray-400">
                    <UserIcon className="w-4 h-4 mr-1" />
                    <span>{podcast.user.name || podcast.user.email}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Link>
        <div className="flex items-center justify-between pt-4 border-t border-gray-700">
          <Typography className="content-text text-xs">
            ID: #{podcast.id}
          </Typography>

          <Button
            size="sm"
            variant="gradient"
            className="flex items-center gap-2"
            onClick={handlePlay}
            disabled={!podcast.audio_file_url}>
            <PlayIcon className="w-4 h-4" />
            Play
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};
