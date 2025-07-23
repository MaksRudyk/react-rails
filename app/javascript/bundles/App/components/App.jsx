import React from "react";
import PropTypes from "prop-types";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { ThemeProvider, Typography } from "@material-tailwind/react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { AudioProvider, useAudio } from "./contexts/AudioContext";
import AudioPlayer, { RHAP_UI } from "react-h5-audio-player";
import { Hero } from "./pages/Hero";
import { Navbar } from "./Navbar";
import { Dashboard } from "./pages/Dashboard";
import { Team } from "./pages/Team";
import { Projects } from "./pages/Projects";
import { Calendar } from "./pages/Calendar";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { PageNotFound } from "./PageNotFound";
import { CreatePodcast } from "./pages/CreatePodcast";
import { PodcastDetail } from "./pages/PodcastDetail";
import { Podcasts } from "./pages/Podcasts";
import { AudioPlayerComponent } from "./AudioPlayerComponent";

const App = ({ signedIn }) => {
  return (
    <ThemeProvider>
      <AuthProvider initialSignedIn={signedIn}>
        <AudioProvider>
          <Router>
            <Navbar />
            <div className="flex flex-col justify-center items-center mx-auto z-10 relative mt-25 pt-12 pb-32">
              <Routes>
                <Route path="/" element={<Hero />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/team" element={<Team />} />
                <Route path="/projects" element={<Projects />} />
                <Route path="/calendar" element={<Calendar />} />
                <Route path="/podcasts/new" element={<CreatePodcast />} />
                <Route path="/podcasts" element={<Podcasts />} />
                <Route path="/podcasts/:id" element={<PodcastDetail />} />
                <Route path="*" element={<PageNotFound />} />
              </Routes>
            </div>
            <AudioPlayerComponent />
          </Router>
        </AudioProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

App.propTypes = {
  signedIn: PropTypes.bool.isRequired,
};

export default App;
