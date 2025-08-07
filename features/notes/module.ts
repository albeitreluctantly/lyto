import { Effect } from "effect";
import { AddNoteModule } from "./add-note/module";
import { DisplayNotesModule } from "./display-notes/module";

export const NotesModule = Effect.gen(function* () {
  const modules = yield* Effect.all(
    {
      displayNotes: DisplayNotesModule,
      addNote: AddNoteModule,
    },
    {
      concurrency: "unbounded",
    }
  );

  return modules;
});
