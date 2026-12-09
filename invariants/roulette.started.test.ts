import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  BUY_IN,
  emptyLobby,
  isStarted,
  join,
  start,
} from "./roulette.ts";

describe("isStarted", () => {
  it("is false until start", () => {
    let lobby = emptyLobby();
    lobby = join(lobby, "alice", BUY_IN);
    lobby = join(lobby, "bob", BUY_IN);
    assert.equal(isStarted(lobby), false);
    lobby = start(lobby);
    assert.equal(isStarted(lobby), true);
  });
});
