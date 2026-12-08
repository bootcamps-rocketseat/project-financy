import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Credentials } from "./login";

export type Registration = Credentials & { name: string };

export const REGISTER: TypedDocumentNode<{ register: { user: { id: string } } }, { data: Registration }> = gql`
  mutation Register($data: RegisterInput!) {
    register(data: $data) {
      user { id }
    }
  }
`;
