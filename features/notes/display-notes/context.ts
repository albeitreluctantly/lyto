import { Context } from "effect";
import { Note } from "../note";

export class DisplayNotesContext extends Context.Tag("DisplayNotesContext")<
  DisplayNotesContext,
  {
    readonly onNotePress?: (note: Note) => void;
  }
>() {}
