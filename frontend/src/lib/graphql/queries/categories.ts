import { gql, type TypedDocumentNode } from "@apollo/client";
import { CATEGORY_FIELDS } from "@/lib/graphql/fragments/category";
import type { TransactionCategory } from "@/types/transaction";

export const CATEGORIES: TypedDocumentNode<{ categories: TransactionCategory[] }> = gql`
  query Categories {
    categories { ...CategoryFields }
  }
  ${CATEGORY_FIELDS}
`;
