import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Session } from "@/types/session";

export type Credentials = { email: string; password: string };

export const LOGIN: TypedDocumentNode<{ login: Session }, { data: Credentials }> = gql`
  mutation Login($data: LoginInput!) {
    login(data: $data) {
      token
      user { id name email }
    }
  }
`;
