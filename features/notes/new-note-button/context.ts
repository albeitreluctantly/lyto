import { Context } from "effect";
import { Note } from "../note";

export class AddNoteContext extends Context.Tag("AddNoteContext")<
  AddNoteContext,
  { readonly pressHandler: (noteId: Note["id"]) => void }
>() {}
