import { useQuery } from "@tanstack/react-query";
import { Either } from "effect";
import { Note } from "../note";

export const useNoteList = ({
  query,
}: {
  query: () => Promise<Either.Either<Note[], any>>;
}) => {
  return useQuery({
    queryKey: ["notes"],
    queryFn: query,
  });
};
