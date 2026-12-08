import { gql, type TypedDocumentNode } from "@apollo/client";

export const DELETE_TRANSACTION: TypedDocumentNode<
  { deleteTransaction: { success: boolean } },
  { id: string }
> = gql`
  mutation DeleteTransaction($id: String!) {
    deleteTransaction(id: $id) { success }
  }
`;
