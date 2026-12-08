import { gql, type TypedDocumentNode } from "@apollo/client";

export type CategoryInput = {
  name: string;
  description?: string | null;
  icon?: string | null;
  color?: string | null;
};

export const CREATE_CATEGORY: TypedDocumentNode<
  { createCategory: { id: string } },
  { data: CategoryInput }
> = gql`
  mutation CreateCategory($data: CategoryInput!) {
    createCategory(data: $data) { id }
  }
`;
