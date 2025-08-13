import React from "react";
import { GraphQLPodcastForm } from "../podcasts/GraphQLPodcastForm";

export const CreateGraphQLPodcast = () => {
  return (
    <>
      <h1 className="h1 text-center mb-8">Create a New Podcast (GraphQL)</h1>
      <GraphQLPodcastForm />
    </>
  );
};
