import { Database } from "@core/services/database";
import { Effect, Schema } from "effect";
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
            () => notesQuery
          )
        );

        return yield* Schema.decodeUnknown(Schema.mutable(Schema.Array(Note)))(
          result
        );
      }),
      addNote: Effect.fn(function* (note: Note) {
        yield* db.execute(
          "INSERT INTO notes (id, title, content, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?)",
          [
            note.id,
            note.title,
            note.content,
            note.createdAt.epochMillis,
            note.updatedAt.epochMillis,
          ]
        );
        return note;
      }),
      updateNote: Effect.fn(function* (note: Note) {
        yield* db.execute(
          "UPDATE notes SET title = ?, content = ?, updatedAt = ? WHERE id = ?",
          [note.title, note.content, note.updatedAt.epochMillis, note.id]
        );
        return note;
      }),
      deleteNote: Effect.fn(function* (id: Note["id"]) {
        yield* db.execute("DELETE FROM notes WHERE id = ?", [id]);
        return id;
      }),
      clearNotes: Effect.fn(function* () {
        yield* db.execute("DELETE FROM notes");
      }),
    };
  }),
}) {}
