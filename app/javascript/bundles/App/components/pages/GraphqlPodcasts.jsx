import React from "react";
import { useQuery } from "@apollo/client";
import { GET_PODCASTS } from "../../graphql/queries";

export const GraphqlPodcasts = () => {
  const { loading, error, data } = useQuery(GET_PODCASTS);

  console.log(data);

  return <div>GraphqlPodcasts</div>;
};
