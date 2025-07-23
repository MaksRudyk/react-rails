import React from "react";
import { Typography } from "@material-tailwind/react";
import AudioPlayer from "react-h5-audio-player";
import { useAudio } from "./contexts/AudioContext";
import "react-h5-audio-player/lib/styles.css";

export const AudioPlayerComponent = () => {
  const { currentAudio, currentPodcast } = useAudio();

  if (!currentAudio) {
    return null;
  }

  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        {currentPodcast && (
          <div className="flex items-center gap-3 py-2 text-white">
            <div className="flex-1">
              <Typography variant="small" className="font-medium">
                {currentPodcast.title}
              </Typography>
              <Typography variant="small" className="text-gray-400">
                {currentPodcast.user?.name}
              </Typography>
            </div>
          </div>
        )}
        <AudioPlayer
          src={currentAudio}
          autoPlay
          showJumpControls={false}
          showDownloadProgress={false}
          hasDefaultKeyBindings={false}
          layout="horizontal"
        />
      </div>
    </footer>
  );
};
