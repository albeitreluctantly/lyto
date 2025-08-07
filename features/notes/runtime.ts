import { Layer, ManagedRuntime } from "effect";
import { NoteService } from "./note-service";

export const NotesRuntimeClient = ManagedRuntime.make(
  Layer.mergeAll(NoteService.Default).pipe(Layer.provide(Layer.scope))
);
