import { router } from "expo-router";
import { Note } from "../note";

export const openEditor = (noteId: Note["id"]) => {
  router.navigate(`./edit/${noteId}`);
};
