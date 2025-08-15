import { Context } from "effect";

export class AddNoteContext extends Context.Tag("AddNoteContext")<
  AddNoteContext,
  { readonly pressHandler: () => void }
>() {}
