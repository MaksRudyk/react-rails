jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  BrowserRouter: ({ children }) => (
    <div data-testid="browser-router">{children}</div>
  ),
  Routes: ({ children }) => <div data-testid="routes">{children}</div>,
  Route: ({ element }) => <div data-testid="route">{element}</div>,
}));

jest.mock("../../pages/Hero", () => ({
  Hero: () => <div data-testid="hero-page">Hero</div>,
}));

jest.mock("../../pages/Login", () => ({
  Login: () => <div data-testid="login-page">Login</div>,
}));

jest.mock("../../pages/Signup", () => ({
  Signup: () => <div data-testid="signup-page">Signup</div>,
}));

jest.mock("../../pages/CreatePodcast", () => ({
  CreatePodcast: () => (
    <div data-testid="create-podcast-page">Create Podcast</div>
  ),
}));

jest.mock("../../pages/PodcastDetail", () => ({
  PodcastDetail: () => (
    <div data-testid="podcast-detail-page">Podcast Detail</div>
  ),
}));

jest.mock("../../pages/Podcasts", () => ({
  Podcasts: () => <div data-testid="podcasts-page">Podcasts</div>,
}));

jest.mock("../../PageNotFound", () => ({
  PageNotFound: () => <div data-testid="page-not-found">404</div>,
}));

jest.mock("../../Navbar", () => ({
  Navbar: () => <nav data-testid="navbar">Navbar</nav>,
}));

jest.mock("../../AudioPlayerComponent", () => ({
  AudioPlayerComponent: () => (
    <div data-testid="audio-player-component">Audio Player</div>
  ),
}));
