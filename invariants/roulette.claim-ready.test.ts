import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  BUY_IN,
  emptyLobby,
  isClaimReady,
  join,
  spin,
  start,
} from "./roulette.ts";

const ENTROPY =
  "0000000000000001000000000000000000000000000000000000000000000000";

describe("isClaimReady", () => {
  it("is false with two alive and true after one spin leaves a single seat", () => {
    let lobby = emptyLobby();
    lobby = join(lobby, "alice", BUY_IN);
    lobby = join(lobby, "bob", BUY_IN);
    lobby = start(lobby);
    assert.equal(isClaimReady(lobby), false);
    const spun = spin(lobby, ENTROPY);
    assert.equal(isClaimReady(spun.lobby), true);
  });
});
