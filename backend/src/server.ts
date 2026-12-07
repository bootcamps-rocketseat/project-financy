import "reflect-metadata";
import "dotenv/config";
import { ApolloServer } from "@apollo/server";
import { buildSchema } from "type-graphql";
import express from "express";
import { expressMiddleware } from "@as-integrations/express5";
import cors from "cors";
import { buildContext } from "./graphql/context";
import { AuthResolver } from "./resolvers/auth.resolver";
import { CategoryResolver } from "./resolvers/category.resolver";
import { HealthResolver } from "./resolvers/health.resolver";
import { TransactionResolver } from "./resolvers/transaction.resolver";
import { UserResolver } from "./resolvers/user.resolver";

async function startServer() {
  const app = express();

  app.use(
    cors({
      origin: "http://localhost:5173",
      credentials: true,
    }),
  );

  const schema = await buildSchema({
    resolvers: [
      AuthResolver,
      CategoryResolver,
      HealthResolver,
      TransactionResolver,
      UserResolver,
    ],
    validate: false,
    emitSchemaFile: "./schema.graphql",
  });

  const server = new ApolloServer({
    schema,
  });

  await server.start();

  app.use(
    "/graphql",
    express.json(),
    expressMiddleware(server, {
      context: buildContext,
    }),
  );

  const port = process.env.PORT || 4000;
  const url = `http://localhost:${port}/graphql`;

  app.listen({ port }, () => {
    console.log(`🚀 Server ready at ${url}`);
  });
}

startServer();
