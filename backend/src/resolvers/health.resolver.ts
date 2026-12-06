import { Query, Resolver } from "type-graphql";

@Resolver()
export class HealthResolver {
  @Query(() => Boolean)
  health(): boolean {
    return true;
  }
}
