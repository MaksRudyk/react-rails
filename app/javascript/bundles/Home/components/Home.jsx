import PropTypes from "prop-types";
import React, { useState } from "react";
import { BackgroundBeams } from "./ui/background-beams";
import { Hero } from "./Hero";
import { Navbar } from "./Navbar";

const Home = (props) => {
  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
};

Home.propTypes = {
  name: PropTypes.string.isRequired, // this is passed from the Rails view
};

export default Home;
