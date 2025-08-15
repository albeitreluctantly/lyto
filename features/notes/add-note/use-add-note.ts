import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Array, Either } from "effect";
import { Note } from "../note";

export const useAddNote = ({
  mutation,
}: {
  mutation: (note: Note) => Promise<Either.Either<Note, any>>;
}) => {
  const queryClient = useQueryClient();

  const createNoteMutation = useMutation({
    mutationFn: async (note: Note) => {
      const result = await mutation(note);

      Either.map(result, (createdNote) => {
        queryClient.setQueryData(
          ["notes"],
          (notesState: Either.Either<Note[], any>) => {
            return Either.map(notesState, Array.prepend(createdNote));
          }
        );
      });

      return result;
    },
  });

  return createNoteMutation;
};
