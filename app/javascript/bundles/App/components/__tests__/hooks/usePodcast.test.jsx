import { renderHook, act, waitFor } from "@testing-library/react";
import { usePodcast } from "../../hooks/usePodcast";
import axios from "axios";

const mockAxios = axios;

describe("usePodcast Hook", () => {
  describe("initial state", () => {
    it("has correct initial state", () => {
      const { result } = renderHook(() => usePodcast());

      expect(result.current.podcast).toBeNull();
      expect(result.current.podcasts).toEqual([]);
      expect(result.current.loading).toBe(true);
      expect(result.current.error).toBeNull();
      expect(typeof result.current.fetchPodcast).toBe("function");
      expect(typeof result.current.createPodcast).toBe("function");
      expect(typeof result.current.fetchPodcasts).toBe("function");
    });
  });

  describe("fetchPodcast", () => {
    it("handles successful podcast fetch", async () => {
      const mockPodcast = {
        id: 1,
        title: "Test Podcast",
        description: "Test Description",
      };
      mockAxios.get.mockResolvedValue({ data: mockPodcast });

      const { result } = renderHook(() => usePodcast());

      await act(async () => {
        await result.current.fetchPodcast(1);
      });

      expect(mockAxios.get).toHaveBeenCalledWith("/api/podcasts/1");
      expect(result.current.podcast).toEqual(mockPodcast);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it("handles fetch error", async () => {
      const errorMessage = "Network Error";
      mockAxios.get.mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => usePodcast());

      await act(async () => {
        await result.current.fetchPodcast(1);
      });

      expect(result.current.podcast).toBeNull();
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBe(errorMessage);
    });

    it("handles server error response", async () => {
      const serverError = {
        response: {
          data: { message: "Podcast not found" },
        },
        message: "Request failed",
      };
      mockAxios.get.mockRejectedValue(serverError);

      const { result } = renderHook(() => usePodcast());

      await act(async () => {
        await result.current.fetchPodcast(1);
      });

      expect(result.current.error).toBe("Podcast not found");
    });

    it("handles empty id", async () => {
      const { result } = renderHook(() => usePodcast());

      await act(async () => {
        await result.current.fetchPodcast(null);
      });

      expect(mockAxios.get).not.toHaveBeenCalled();
      expect(result.current.loading).toBe(false);
    });
  });

  describe("createPodcast", () => {
    const mockPodcastData = {
      title: "New Podcast",
      description: "New Description",
      audio_file: new File(["content"], "audio.mp3", { type: "audio/mp3" }),
    };

    it("handles successful podcast creation", async () => {
      const mockResponse = {
        id: 1,
        title: "New Podcast",
        description: "New Description",
      };
      mockAxios.post.mockResolvedValue({ data: mockResponse });

      const { result } = renderHook(() => usePodcast());

      let createResult;
      await act(async () => {
        createResult = await result.current.createPodcast(mockPodcastData);
      });

      expect(mockAxios.post).toHaveBeenCalledWith(
        "/api/podcasts",
        expect.any(FormData),
        {
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        }
      );
      expect(createResult).toEqual({ success: true, data: mockResponse });
      expect(result.current.podcast).toEqual(mockResponse);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it("handles creation error", async () => {
      const errorMessage = "Creation failed";
      mockAxios.post.mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => usePodcast());

      let createResult;
      await act(async () => {
        createResult = await result.current.createPodcast(mockPodcastData);
      });

      expect(createResult).toEqual({ success: false, error: errorMessage });
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBe(errorMessage);
    });

    it("formats FormData correctly", async () => {
      mockAxios.post.mockResolvedValue({ data: {} });

      const { result } = renderHook(() => usePodcast());

      await act(async () => {
        await result.current.createPodcast(mockPodcastData);
      });

      const formDataCall = mockAxios.post.mock.calls[0][1];
      expect(formDataCall).toBeInstanceOf(FormData);

      expect(mockAxios.post).toHaveBeenCalledWith(
        "/api/podcasts",
        expect.any(FormData),
        expect.objectContaining({
          headers: { "Content-Type": "multipart/form-data" },
          withCredentials: true,
        })
      );
    });
  });

  describe("fetchPodcasts", () => {
    it("handles successful podcasts fetch", async () => {
      const mockPodcasts = [
        { id: 1, title: "Podcast 1" },
        { id: 2, title: "Podcast 2" },
      ];
      mockAxios.get.mockResolvedValue({ data: mockPodcasts });

      const { result } = renderHook(() => usePodcast());

      let fetchResult;
      await act(async () => {
        fetchResult = await result.current.fetchPodcasts();
      });

      expect(mockAxios.get).toHaveBeenCalledWith("/api/podcasts");
      expect(fetchResult).toEqual({ success: true, data: mockPodcasts });
      expect(result.current.podcasts).toEqual(mockPodcasts);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBeNull();
    });

    it("handles fetch error", async () => {
      const errorMessage = "Failed to load";
      mockAxios.get.mockRejectedValue(new Error(errorMessage));

      const { result } = renderHook(() => usePodcast());

      let fetchResult;
      await act(async () => {
        fetchResult = await result.current.fetchPodcasts();
      });

      expect(fetchResult).toEqual({ success: false, error: errorMessage });
      expect(result.current.podcasts).toEqual([]);
      expect(result.current.loading).toBe(false);
      expect(result.current.error).toBe(errorMessage);
    });
  });
});
