import { gql, type TypedDocumentNode } from "@apollo/client";
import { CATEGORY_FIELDS } from "@/lib/graphql/fragments/category";

import type { Transaction, TransactionCategory } from "@/types/transaction";

export type DashboardData = {
  categories: TransactionCategory[];
  transactions: Transaction[];
};

export const DASHBOARD: TypedDocumentNode<DashboardData> = gql`
  query Dashboard {
    categories { ...CategoryFields }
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
  }
  ${CATEGORY_FIELDS}
`;
