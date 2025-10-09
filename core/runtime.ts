import { Fiber, Layer, ManagedRuntime, Effect } from "effect";
import { Database } from "./services/database";
import { Crypto } from "./services";
import { useEffect, useMemo } from "react";

const AppLayerLive = Layer.mergeAll(Database.Default, Crypto.Default);

export const AppRuntimeClient = ManagedRuntime.make(AppLayerLive);

export const useRuntime = () => {
  const runtime = useMemo(() => AppRuntimeClient, []);

  return runtime;
};

export const useModule = <
  A,
  E,
  R extends Layer.Layer.Success<typeof AppLayerLive>
>(
  module: Effect.Effect<A, E, R>
) => {
  const runtime = useRuntime();

  const fiber = useMemo(() => runtime.runFork(module), [runtime, module]);

  useEffect(
    () => () => void Effect.runPromise(Fiber.interrupt(fiber)),
    [fiber]
  );

  return Effect.runPromise(fiber);
};
