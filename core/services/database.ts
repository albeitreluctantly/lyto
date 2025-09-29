import { Data, Effect } from "effect";
import * as SQlite from "expo-sqlite";

class DatabaseError extends Data.TaggedError("DatabaseError") {}

export class Database extends Effect.Service<Database>()("core/Database", {
  scoped: Effect.gen(function* () {
    const db = yield* Effect.acquireRelease(
      Effect.promise(() => {
        console.log("Opening database...");
        return SQlite.openDatabaseAsync("app.db");
      }),
      (db) => {
        console.log("Closing database...");
        return Effect.promise(() => db.closeAsync());
      }
    );

    return {
      query: (sql: string, params: SQlite.SQLiteBindParams = {}) =>
        Effect.tryPromise({
          try: () => db.getAllAsync(sql, params),
          catch: () => new DatabaseError(),
        }),
      execute: (sql: string, params: SQlite.SQLiteBindParams = {}) =>
        Effect.tryPromise({
          try: () => db.runAsync(sql, params),
          catch: () => new DatabaseError(),
        }),
    };
  }),
  accessors: true,
}) {}
