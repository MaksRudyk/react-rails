import React, { createContext, useContext, useState } from "react";

const AudioContext = createContext();

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (!context) {
    throw new Error("useAudio must be used within an AudioProvider");
  }
  return context;
};

export const AudioProvider = ({ children }) => {
  const [currentAudio, setCurrentAudio] = useState(null);
  const [currentPodcast, setCurrentPodcast] = useState(null);

  const playAudio = (audioUrl, podcast) => {
    setCurrentAudio(audioUrl);
    setCurrentPodcast(podcast);
    localStorage.setItem("currentPodcastAudio", audioUrl);
    if (podcast) {
      localStorage.setItem("currentPodcast", JSON.stringify(podcast));
    }
  };

  const clearAudio = () => {
    setCurrentAudio(null);
    setCurrentPodcast(null);
    localStorage.removeItem("currentPodcastAudio");
    localStorage.removeItem("currentPodcast");
  };

  React.useEffect(() => {
    const storedAudio = localStorage.getItem("currentPodcastAudio");
    const storedPodcast = localStorage.getItem("currentPodcast");

    if (storedAudio) {
      setCurrentAudio(storedAudio);
    }

    if (storedPodcast) {
      try {
        setCurrentPodcast(JSON.parse(storedPodcast));
      } catch (error) {
        console.error("Error parsing stored podcast:", error);
      }
    }
  }, []);

  return (
    <AudioContext.Provider
      value={{
        currentAudio,
        currentPodcast,
        playAudio,
        clearAudio,
      }}>
      {children}
    </AudioContext.Provider>
  );
};
