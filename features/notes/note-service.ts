import { Effect, Schema } from "effect";
import { Database } from "@core/services/database";
import { Note } from "./note";

export class NoteService extends Effect.Service<NoteService>()("NoteService", {
  accessors: true,
  scoped: Effect.gen(function* () {
    const db = yield* Database;

    return {
      getNotes: Effect.gen(function* () {
        const notesQuery = db.query(
          "SELECT * FROM notes ORDER BY createdAt DESC"
        );

        const result = yield* Effect.orElse(notesQuery, () =>
          Effect.andThen(
            db.execute(
              "CREATE TABLE IF NOT EXISTS notes (id TEXT PRIMARY KEY, title TEXT, content TEXT, createdAt TEXT, updatedAt TEXT)"
            ),
            () => db.query("SELECT * FROM notes ORDER BY createdAt DESC")
          )
        );

        return yield* Schema.decodeUnknown(Schema.mutable(Schema.Array(Note)))(
          result
        );
      }),
      addNote: (note: Note) =>
        Effect.gen(function* () {
          yield* db.execute(
            "INSERT INTO notes (id, title, content, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)",
            [
              note.id,
              note.title,
              note.content,
              note.createdAt.toISOString(),
              note.updatedAt.toISOString(),
            ]
          );
          return note;
        }),
      updateNote: (note: Note) =>
        Effect.gen(function* () {
          yield* db.execute(
            "UPDATE notes SET title = ?, content = ?, updatedAt = ? WHERE id = ?",
            [note.title, note.content, note.updatedAt.toISOString(), note.id]
          );
          return note;
        }),
      deleteNote: (id: Note["id"]) =>
        db.execute("DELETE FROM notes WHERE id = ?", [id]).pipe(Effect.asVoid),
    };
  }),
}) {}
