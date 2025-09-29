import { Effect, Layer } from "effect";
import { AddNoteModule, AddNoteContext } from "./new-note-button";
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
      addNote: AddNoteModule.pipe(
        Effect.provideService(
          AddNoteContext,
          AddNoteContext.of({
            pressHandler: editNote.openEditor,
          })
        )
      ),
      editNote: EditNoteModule,
    },
    {
      concurrency: "unbounded",
    }
  );

  return modules;
}).pipe(Effect.provide(NotesLayer));
