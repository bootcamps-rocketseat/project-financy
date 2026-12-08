import { gql, type TypedDocumentNode } from "@apollo/client";

import type { NewTransaction } from "@/types/transaction";

export const CREATE_TRANSACTION: TypedDocumentNode<
  { createTransaction: { id: string } },
  { data: NewTransaction }
> = gql`
  mutation CreateTransaction($data: CreateTransactionInput!) {
    createTransaction(data: $data) { id }
  }
`;
