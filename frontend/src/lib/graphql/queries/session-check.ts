import { gql } from "@apollo/client";

export const SESSION_CHECK = gql`
  query SessionCheck {
    categories { id }
  }
`;
