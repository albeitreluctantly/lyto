import { Layer, ManagedRuntime } from "effect";
import { Database } from "./services/database";
import { Crypto } from "./services";

const AppLayerLive = Layer.mergeAll(Database.Default, Crypto.Default);

export const AppRuntimeClient = ManagedRuntime.make(AppLayerLive);
