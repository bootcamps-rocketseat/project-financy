import { gql } from "@apollo/client";

export const CATEGORY_FIELDS = gql`
  fragment CategoryFields on CategoryModel {
    id
    name
    description
    icon
    color
    createdAt
    updatedAt
  }
`;
