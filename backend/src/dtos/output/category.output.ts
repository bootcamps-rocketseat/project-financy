import { Field, ObjectType } from "type-graphql";

@ObjectType()
export class DeleteCategoryOutput {
  @Field(() => Boolean)
  success!: boolean;
}
