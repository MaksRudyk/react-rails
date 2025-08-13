import React from "react";
import PropTypes from "prop-types";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider, useSelector } from "react-redux";
import { ThemeProvider } from "@material-tailwind/react";
import { AuthProvider } from "./contexts/AuthContext";
import { AudioProvider } from "./contexts/AudioContext";
import store from "../store";
import { Hero } from "./pages/Hero";
import { Navbar } from "./Navbar";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { PageNotFound } from "./PageNotFound";
import { CreatePodcast } from "./pages/CreatePodcast";
import { CreateGraphQLPodcast } from "./pages/CreateGraphQLPodcast";
import { PodcastDetail } from "./pages/PodcastDetail";
import { Podcasts } from "./pages/Podcasts";
import { AudioPlayerComponent } from "./AudioPlayerComponent";
import { AlertDismissible } from "./ui/AlertDismissible";
import { selectNotifications } from "../store/slices/uiSlice";
import { ApolloClient, InMemoryCache, ApolloProvider } from "@apollo/client";
import createUploadLink from "apollo-upload-client/createUploadLink.mjs";
import { GraphqlPodcastDetail } from "./pages/GraphqlPodcastDetail";

const AppContent = () => {
  const notifications = useSelector(selectNotifications);

  return (
    <ThemeProvider>
      <Router>
        <div
          className={`fixed top-15 flex flex-col right-4 z-50 mb-2 shadow-lg rounded-lg transform transition-all duration-300 ease-in-out gap-3`}>
          {notifications.map((notification, index) => (
            <AlertDismissible
              key={notification.id || index}
              message={notification.message}
              notification={notification}
            />
          ))}
        </div>
        <Navbar />
        <div className="flex flex-col justify-center items-center mx-auto z-10 relative mt-25 pt-12 pb-32">
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/podcasts/new" element={<CreatePodcast />} />
            <Route
              path="/podcasts/new-graphql"
              element={<CreateGraphQLPodcast />}
            />
            <Route
              path="/graphql-podcasts/:id"
              element={<GraphqlPodcastDetail />}
            />
            <Route path="/podcasts" element={<Podcasts />} />
            <Route path="/podcasts/:id" element={<PodcastDetail />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </div>
        <AudioPlayerComponent />
      </Router>
    </ThemeProvider>
  );
};

const client = new ApolloClient({
  link: createUploadLink({
    uri: "http://localhost:3000/graphql",
    headers: {
      "Apollo-Require-Preflight": "true",
    },
  }),
  cache: new InMemoryCache(),
});

const App = ({ signedIn }) => {
  return (
    <ApolloProvider client={client}>
      <Provider store={store}>
        <AuthProvider initialSignedIn={signedIn}>
          <AudioProvider>
            <AppContent />
          </AudioProvider>
        </AuthProvider>
      </Provider>
    </ApolloProvider>
  );
};

App.propTypes = {
  signedIn: PropTypes.bool.isRequired,
};

export default App;
