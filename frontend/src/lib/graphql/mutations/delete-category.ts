import { gql, type TypedDocumentNode } from "@apollo/client";

export const DELETE_CATEGORY: TypedDocumentNode<
  { deleteCategory: { success: boolean } },
  { id: string }
> = gql`
  mutation DeleteCategory($id: ID!) {
    deleteCategory(id: $id) { success }
  }
`;
