import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { aliveCount, eliminatedCount, emptyLobby, join } from "./roulette.ts";

describe("eliminatedCount", () => {
  it("is 0 after two joins", () => {
    let lobby = emptyLobby();
    lobby = join(lobby, "alice", 1000n);
    lobby = join(lobby, "bob", 1000n);
    assert.equal(aliveCount(lobby), 2);
    assert.equal(eliminatedCount(lobby), 0);
  });
});
