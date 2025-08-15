import { Effect } from "effect";
import { AddNoteModule } from "./add-note/module";
import { DisplayNotesModule } from "./display-notes/module";
import { EditNoteModule } from "./edit-note/module";
import { AddNoteContext } from "./add-note/context";

export const NotesModule = Effect.gen(function* () {
  const editNote = yield* EditNoteModule;

  const modules = yield* Effect.all(
    {
      displayNotes: DisplayNotesModule,
      addNote: AddNoteModule.pipe(
        Effect.provideService(
          AddNoteContext,
          AddNoteContext.of({
            pressHandler: editNote.openEditor,
          })
        )
      ),
    },
    {
      concurrency: "unbounded",
    }
  );

  return modules;
});
