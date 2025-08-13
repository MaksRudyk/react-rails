import React from "react";
import { useQuery } from "@apollo/client";
import { GET_PODCAST } from "../../graphql/queries";
import { useParams } from "react-router-dom";

export const GraphqlPodcastDetail = () => {
  const { id } = useParams();
  const { loading, error, data } = useQuery(GET_PODCAST, { variables: { id } });

  console.log(data);

  return <div>GraphqlPodcastDetail</div>;
};
