import { gql } from "@apollo/client";

export const GET_PODCASTS = gql`
  query GetUsers {
    podcasts {
      id
      title
      description
      audioFileUrl
      userName
    }
  }
`;
