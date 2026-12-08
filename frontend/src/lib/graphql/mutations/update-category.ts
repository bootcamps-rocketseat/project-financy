import { gql, type TypedDocumentNode } from "@apollo/client";
import type { CategoryInput } from "./create-category";

export const UPDATE_CATEGORY: TypedDocumentNode<
  { updateCategory: { id: string } },
  { id: string; data: CategoryInput }
> = gql`
  mutation UpdateCategory($id: ID!, $data: CategoryInput!) {
    updateCategory(id: $id, data: $data) { id }
  }
`;
