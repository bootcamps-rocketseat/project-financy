import {
  Field,
  Float,
  GraphQLISODateTime,
  ID,
  ObjectType,
  registerEnumType,
} from "type-graphql";
import { UserModel } from "./user.model";
import { TransactionType } from "../generated/prisma/enums";
import { CategoryModel } from "./category.model";

registerEnumType(TransactionType, { name: "TransactionType" });

@ObjectType()
export class TransactionModel {
  @Field(() => ID)
  id!: string;

  @Field(() => String)
  description!: string;

  @Field(() => Float)
  amount!: number;

  @Field(() => TransactionType)
  type!: TransactionType;

  @Field(() => GraphQLISODateTime)
  date!: Date;

  @Field(() => GraphQLISODateTime)
  createdAt!: Date;

  @Field(() => GraphQLISODateTime)
  updatedAt!: Date;

  @Field(() => String)
  userId!: string;

  @Field(() => UserModel, { nullable: true })
  user?: UserModel;

  @Field(() => String, { nullable: true })
  categoryId?: string;

  @Field(() => CategoryModel, { nullable: true })
  category?: CategoryModel;
}
