import { Effect, Layer } from "effect";
import { NewNoteModule, NewNoteContext } from "./new-note";
import { DisplayNotesModule } from "./display-notes/module";
import { EditNoteModule } from "./edit-note/module";
import { NoteService } from "./note-service";
import { NotesState } from "./notes-state";
import { AddNote } from "./add-note";
import { DeleteNote } from "./delete-note";

const NotesLayer = Layer.mergeAll(
  NotesState.Default,
  NoteService.Default,
  AddNote.Default,
  DeleteNote.Default
);

export const NotesModule = Effect.gen(function* () {
  const editNote = yield* EditNoteModule;

  const modules = yield* Effect.all(
    {
      displayNotes: DisplayNotesModule,
      addNote: NewNoteModule.pipe(
        Effect.provideService(
          NewNoteContext,
          NewNoteContext.of({
            pressHandler: editNote.openEditor,
          })
        )
      ),
      editNote: Effect.succeed(editNote),
    },
    {
      concurrency: "unbounded",
    }
  );

  return modules;
}).pipe(Effect.provide(NotesLayer));
