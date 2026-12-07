import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  BUY_IN,
  disconnect,
  emptyLobby,
  hasDisconnected,
  isClaimReady,
  join,
  start,
} from "./roulette.ts";

describe("hasDisconnected", () => {
  it("is true after disconnect and blocks claim", () => {
    let lobby = emptyLobby();
    lobby = join(lobby, "alice", BUY_IN);
    lobby = join(lobby, "bob", BUY_IN);
    lobby = start(lobby);
    assert.equal(hasDisconnected(lobby), false);
    lobby = disconnect(lobby, "alice", 1000);
    assert.equal(hasDisconnected(lobby), true);
    assert.equal(isClaimReady(lobby), false);
  });
});
