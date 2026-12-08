import { gql, type TypedDocumentNode } from "@apollo/client";
import { CATEGORY_FIELDS } from "@/lib/graphql/fragments/category";
import type { TransactionCategory } from "@/types/transaction";

export type Category = TransactionCategory & { transactionCount: number | null };

export const CATEGORY_OVERVIEW: TypedDocumentNode<{
  categories: Category[];
  transactionsPaginated: { total: number };
}> = gql`
  query CategoryOverview {
    categories { ...CategoryFields transactionCount }
    transactionsPaginated(pagination: { page: 1, limit: 1 }) { total }
  }
  ${CATEGORY_FIELDS}
`;
