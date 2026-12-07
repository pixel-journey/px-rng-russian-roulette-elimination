import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { BUY_IN, emptyLobby, isEmptyLobby, join } from "./roulette.ts";

describe("isEmptyLobby", () => {
  it("is true on emptyLobby and false after join", () => {
    const lobby = emptyLobby();
    assert.equal(isEmptyLobby(lobby), true);
    const next = join(lobby, "alice", BUY_IN);
    assert.equal(isEmptyLobby(next), false);
  });
});
