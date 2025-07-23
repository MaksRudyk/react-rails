import React, { useEffect, useState } from "react";
import axios from "axios";

export const usePodcast = () => {
  const [podcast, setPodcast] = useState(null);
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPodcast = async (id) => {
    if (!id) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(`/api/podcasts/${id}`);

      setPodcast(response.data);
    } catch (error) {
      console.error("Error fetching podcast:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load podcast"
      );
      setPodcast(null);
    } finally {
      setLoading(false);
    }
  };

  const createPodcast = async (podcastData) => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.post("/api/podcasts", {
        podcast: podcastData,
      });

      setPodcast(response.data);

      return { success: true, data: response.data };
    } catch (error) {
      console.error("Error creating podcast:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to create podcast"
      );

      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  const fetchPodcasts = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.get("/api/podcasts");

      setPodcasts(response.data);

      return { success: true, data: response.data };
    } catch (error) {
      console.error("Error fetching podcasts:", error);

      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to load podcasts"
      );

      setPodcasts([]);

      return { success: false, error: error.message };
    } finally {
      setLoading(false);
    }
  };

  return {
    podcast,
    podcasts,
    loading,
    error,
    fetchPodcast,
    createPodcast,
    fetchPodcasts,
  };
};
