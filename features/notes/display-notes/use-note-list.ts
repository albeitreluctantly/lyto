import { useQuery } from "@tanstack/react-query";
import { NotesRuntimeClient } from "../runtime";
import { getNotes } from "./get-notes";

export const useNoteList = () => {
  return useQuery({
    queryKey: ["notes"],
    queryFn: () => NotesRuntimeClient.runPromise(getNotes),
  });
};
