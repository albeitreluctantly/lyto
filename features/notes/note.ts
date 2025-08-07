import { Schema } from "effect";

export class Note extends Schema.Class<Note>("domain/Note")({
  id: Schema.String,
  title: Schema.String,
  content: Schema.String,
  createdAt: Schema.DateFromString,
  updatedAt: Schema.DateFromString,
}) {}
