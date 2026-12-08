import { gql, type TypedDocumentNode } from "@apollo/client";
import type { Session } from "@/types/session";

export const UPDATE_PROFILE: TypedDocumentNode<
  { updateUser: Session["user"] },
  { data: { name: string } }
> = gql`
  mutation UpdateProfile($data: UpdateUserInput!) {
    updateUser(data: $data) { id name email }
  }
`;
