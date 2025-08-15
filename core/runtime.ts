import { Layer, ManagedRuntime } from "effect";
import { Database } from "./database/database";
import { NotesLayer } from "@features/notes/layer";

const AppLayerLive = Layer.mergeAll(NotesLayer, Database.Default).pipe(
  Layer.provide(Layer.scope)
);

export const AppRuntimeClient = ManagedRuntime.make(AppLayerLive);
