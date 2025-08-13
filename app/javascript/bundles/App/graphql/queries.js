import { gql } from "@apollo/client";

export const GET_PODCAST = gql`
  query GetUser($id: ID!) {
    podcast(id: $id) {
      id
      title
      description
      audioFileUrl
      userName
    }
  }
`;

export const CREATE_PODCAST_MUTATION = gql`
  mutation CreatePodcast($input: CreatePodcastInput!) {
    createPodcast(input: $input) {
      podcast {
        id
        title
        description
        userName
        audioFileUrl
      }
      errors
    }
  }
`;
