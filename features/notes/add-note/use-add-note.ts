import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Array, Effect, Either } from "effect";
import { Note } from "../note";
import { NotesRuntimeClient } from "../runtime";
import { createNote } from "./create-note";

export const useAddNote = () => {
  const queryClient = useQueryClient();

  const createNoteMutation = useMutation({
    mutationFn: (note: Note) =>
      NotesRuntimeClient.runPromise(
        createNote(note).pipe(
          Effect.tap((note) => {
            queryClient.setQueryData(
              ["notes"],
              (notesState: Either.Either<Note[], any>) => {
                return Either.map(notesState, Array.prepend(note));
              }
            );
          })
        )
      ),
  });

  return createNoteMutation;
};
