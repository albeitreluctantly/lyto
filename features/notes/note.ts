import { Schema } from "effect";

const DateFromString = Schema.transform(
  Schema.String,
  Schema.DateTimeUtcFromNumber,
  {
    decode: Number,
    encode: String,
    strict: true,
  }
);

export const Note = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  content: Schema.String,
  createdAt: DateFromString,
  updatedAt: DateFromString,
  isDraft: Schema.optional(Schema.Boolean),
});

export type Note = Schema.Schema.Type<typeof Note>;
