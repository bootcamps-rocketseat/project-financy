import { gql, type TypedDocumentNode } from "@apollo/client";
import { CATEGORY_FIELDS } from "@/lib/graphql/fragments/category";
import type { Transaction, TransactionType } from "@/types/transaction";

export type TransactionFilters = {
  description?: string;
  type?: TransactionType;
  categoryId?: string;
  year?: number;
  month?: number;
};

export const TRANSACTIONS: TypedDocumentNode<
  {
    transactionsPaginated: {
      transactions: Transaction[];
      total: number;
      page: number;
      limit: number;
      totalPages: number;
    };
  },
  { filters: TransactionFilters; pagination: { page: number; limit: number } }
> = gql`
  query Transactions($filters: TransactionFilterInput!, $pagination: TransactionPaginationInput!) {
    transactionsPaginated(filters: $filters, pagination: $pagination) {
      transactions {
        id
        description
        amount
        createdAt
        updatedAt
        date
        type
        category { ...CategoryFields }
      }
      total
      page
      limit
      totalPages
    }
  }
  ${CATEGORY_FIELDS}
`;
