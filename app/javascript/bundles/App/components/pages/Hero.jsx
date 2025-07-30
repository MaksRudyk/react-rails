import React from "react";
import { ReduxControls } from "../ui/ReduxControls";

export const Hero = () => {
  return (
    <>
      <h1 className="h1">Oasis</h1>
      <p className="content-text max-w-lg mx-auto my-2 text-center relative z-10">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Voluptate
        asperiores recusandae exercitationem ullam aut assumenda provident porro
        at quod quia. Consequuntur voluptatibus distinctio tempora porro,
        exercitationem odio tenetur ex nemo?
      </p>
      <ReduxControls />
    </>
  );
};
