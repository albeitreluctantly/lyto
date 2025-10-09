import { Context } from "effect";
import { Note } from "../note";

export class NewNoteContext extends Context.Tag("NewNoteContext")<
  NewNoteContext,
  { readonly pressHandler: (noteId: Note["id"]) => void }
>() {}
