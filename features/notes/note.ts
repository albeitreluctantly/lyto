import { Schema } from "effect";

export const Note = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  content: Schema.String,
  createdAt: Schema.DateFromString,
  updatedAt: Schema.DateFromString,
  isDraft: Schema.optional(Schema.Boolean),
});

export type Note = Schema.Schema.Type<typeof Note>;
