import { Effect } from "effect";
import * as ExpoCrypto from "expo-crypto";

export class Crypto extends Effect.Service<Crypto>()("Crypto", {
  effect: Effect.gen(function* () {
    return {
      randomUUID: Effect.succeed(ExpoCrypto.randomUUID()),
    };
  }),
  accessors: true,
}) {}
