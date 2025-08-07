import { Console, Effect } from "effect";
import { AddNoteButton } from "./add-note-button";

export const AddNoteModule = Effect.gen(function* () {
  yield* Effect.sleep("2 seconds");

  yield* Console.log("AddNoteModule initialized");
  return { AddNoteButton };
});
