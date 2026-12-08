import { gql, type TypedDocumentNode } from "@apollo/client";
import type { NewTransaction } from "@/types/transaction";

export const UPDATE_TRANSACTION: TypedDocumentNode<
  { updateTransaction: { id: string } },
  { id: string; data: Partial<NewTransaction> }
> = gql`
  mutation UpdateTransaction($id: String!, $data: UpdateTransactionInput!) {
    updateTransaction(id: $id, data: $data) { id }
  }
`;
