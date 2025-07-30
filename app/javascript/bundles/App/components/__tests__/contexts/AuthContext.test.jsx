import { renderHook, act, waitFor } from "@testing-library/react";
import { AuthProvider, useAuth } from "../../contexts/AuthContext";
import axios from "axios";

// Mock axios
jest.mock("axios");
const mockAxios = axios;

const createWrapper = (initialSignedIn = false) => {
  return ({ children }) => (
    <AuthProvider initialSignedIn={initialSignedIn}>{children}</AuthProvider>
  );
};

describe("AuthContext", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockAxios.get.mockResolvedValue({
      data: { authenticated: false, user: null },
    });
  });

  describe("useAuth hook", () => {
    it("throws error when used outside AuthProvider", () => {
      expect(() => {
        renderHook(() => useAuth());
      }).toThrow("useAuth must be used within an AuthProvider");
    });

    it("returns context when used within AuthProvider", async () => {
      mockAxios.get.mockResolvedValue({
        data: { authenticated: false, user: null },
      });

      const wrapper = createWrapper();
      let result;

      await act(async () => {
        ({ result } = renderHook(() => useAuth(), { wrapper }));
      });

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current).toHaveProperty("isSignedIn");
      expect(result.current).toHaveProperty("user");
      expect(result.current).toHaveProperty("loading");
      expect(result.current).toHaveProperty("login");
      expect(result.current).toHaveProperty("logout");
      expect(result.current).toHaveProperty("signup");
      expect(result.current).toHaveProperty("checkAuthStatus");
    });
  });

  describe("AuthProvider", () => {
    describe("initial state", () => {
      it("has correct initial state when not signed in", async () => {
        mockAxios.get.mockResolvedValue({
          data: { authenticated: false, user: null },
        });

        const wrapper = createWrapper(false);
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        expect(result.current.isSignedIn).toBe(false);
        expect(result.current.user).toBeNull();
      });

      it("has correct initial state when signed in", async () => {
        const mockUser = {
          id: 1,
          email: "test@example.com",
          name: "Test User",
        };
        mockAxios.get.mockResolvedValue({
          data: { authenticated: true, user: mockUser },
        });

        const wrapper = createWrapper(true);
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        expect(result.current.isSignedIn).toBe(true);
        expect(result.current.user).toEqual(mockUser);
      });
    });

    describe("checkAuthStatus", () => {
      it("updates state on successful auth check", async () => {
        const mockUser = {
          id: 1,
          email: "test@example.com",
          name: "Test User",
        };
        mockAxios.get.mockResolvedValue({
          data: { authenticated: true, user: mockUser },
        });

        const wrapper = createWrapper();
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        expect(mockAxios.get).toHaveBeenCalledWith("/api/auth/status", {
          withCredentials: true,
        });
        expect(result.current.isSignedIn).toBe(true);
        expect(result.current.user).toEqual(mockUser);
      });

      it("handles auth check error", async () => {
        mockAxios.get.mockRejectedValue(new Error("Network error"));

        const wrapper = createWrapper();
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        expect(result.current.isSignedIn).toBe(false);
        expect(result.current.user).toBeNull();
      });
    });

    describe("login", () => {
      it("handles successful login", async () => {
        const mockUser = {
          id: 1,
          email: "test@example.com",
          name: "Test User",
        };

        mockAxios.get.mockResolvedValue({
          data: { authenticated: false, user: null },
        });

        mockAxios.post.mockResolvedValue({
          data: {
            status: {
              data: { user: mockUser },
            },
          },
        });

        const wrapper = createWrapper();
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        let loginResult;
        await act(async () => {
          loginResult = await result.current.login(
            "test@example.com",
            "password"
          );
        });

        expect(mockAxios.post).toHaveBeenCalledWith(
          "/api/login",
          { user: { email: "test@example.com", password: "password" } },
          { withCredentials: true }
        );
        expect(loginResult).toEqual({ success: true });
        expect(result.current.isSignedIn).toBe(true);
        expect(result.current.user).toEqual(mockUser);
      });

      it("handles login error", async () => {
        mockAxios.get.mockResolvedValue({
          data: { authenticated: false, user: null },
        });

        const errorResponse = {
          response: {
            data: {
              status: { message: "Invalid credentials" },
            },
          },
        };
        mockAxios.post.mockRejectedValue(errorResponse);

        const wrapper = createWrapper();
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        let loginResult;
        await act(async () => {
          loginResult = await result.current.login("test@example.com", "wrong");
        });

        expect(loginResult).toEqual({
          success: false,
          error: "Invalid credentials",
        });
        expect(result.current.isSignedIn).toBe(false);
        expect(result.current.user).toBeNull();
      });

      it("handles login error without specific message", async () => {
        mockAxios.get.mockResolvedValue({
          data: { authenticated: false, user: null },
        });

        mockAxios.post.mockRejectedValue(new Error("Network error"));

        const wrapper = createWrapper();
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        let loginResult;
        await act(async () => {
          loginResult = await result.current.login(
            "test@example.com",
            "password"
          );
        });

        expect(loginResult).toEqual({ success: false, error: "Login failed" });
      });
    });

    describe("logout", () => {
      it("handles successful logout", async () => {
        const mockUser = {
          id: 1,
          email: "test@example.com",
          name: "Test User",
        };

        mockAxios.get.mockResolvedValue({
          data: { authenticated: true, user: mockUser },
        });

        mockAxios.delete.mockResolvedValue({});

        const wrapper = createWrapper(true);
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        let logoutResult;
        await act(async () => {
          logoutResult = await result.current.logout();
        });

        expect(mockAxios.delete).toHaveBeenCalledWith("/api/logout", {
          withCredentials: true,
        });
        expect(logoutResult).toEqual({ success: true });
        expect(result.current.isSignedIn).toBe(false);
        expect(result.current.user).toBeNull();
      });

      it("handles logout error", async () => {
        mockAxios.get.mockResolvedValue({
          data: { authenticated: true, user: { id: 1 } },
        });

        mockAxios.delete.mockRejectedValue(new Error("Network error"));

        const wrapper = createWrapper(true);
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        let logoutResult;
        await act(async () => {
          logoutResult = await result.current.logout();
        });

        expect(logoutResult).toEqual({
          success: false,
          error: "Logout failed",
        });

        expect(result.current.isSignedIn).toBe(false);
        expect(result.current.user).toBeNull();
      });
    });

    describe("signup", () => {
      it("handles successful signup", async () => {
        const mockUser = {
          id: 1,
          email: "test@example.com",
          name: "Test User",
        };

        mockAxios.get.mockResolvedValue({
          data: { authenticated: false, user: null },
        });

        mockAxios.post.mockResolvedValue({
          data: {
            data: { user: mockUser },
          },
        });

        const wrapper = createWrapper();
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        let signupResult;
        await act(async () => {
          signupResult = await result.current.signup(
            "Test User",
            "test@example.com",
            "password"
          );
        });

        expect(mockAxios.post).toHaveBeenCalledWith(
          "/api/signup",
          {
            user: {
              name: "Test User",
              email: "test@example.com",
              password: "password",
            },
          },
          { withCredentials: true }
        );
        expect(signupResult).toEqual({ success: true });
        expect(result.current.isSignedIn).toBe(true);
        expect(result.current.user).toEqual(mockUser);
      });

      it("handles signup error", async () => {
        mockAxios.get.mockResolvedValue({
          data: { authenticated: false, user: null },
        });

        const errorResponse = {
          response: {
            data: {
              status: { message: "Email already taken" },
            },
          },
        };
        mockAxios.post.mockRejectedValue(errorResponse);

        const wrapper = createWrapper();
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        let signupResult;
        await act(async () => {
          signupResult = await result.current.signup(
            "Test User",
            "test@example.com",
            "password"
          );
        });

        expect(signupResult).toEqual({
          success: false,
          error: "Email already taken",
        });
        expect(result.current.isSignedIn).toBe(false);
        expect(result.current.user).toBeNull();
      });
    });

    describe("loading states", () => {
      it("sets loading during async operations", async () => {
        mockAxios.get.mockResolvedValue({
          data: { authenticated: false, user: null },
        });

        mockAxios.post.mockImplementation(
          () =>
            new Promise((resolve) =>
              setTimeout(
                () => resolve({ data: { status: { data: { user: {} } } } }),
                100
              )
            )
        );

        const wrapper = createWrapper();
        let result;

        await act(async () => {
          ({ result } = renderHook(() => useAuth(), { wrapper }));
        });

        await waitFor(() => {
          expect(result.current.loading).toBe(false);
        });

        act(() => {
          result.current.login("test@example.com", "password");
        });

        expect(result.current.loading).toBe(true);
      });
    });
  });
});
