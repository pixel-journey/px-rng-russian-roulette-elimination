import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { BUY_IN, emptyLobby, isLobbyFull, join, MAX_SEATS } from "./roulette.ts";

describe("isLobbyFull", () => {
  it("is false until MAX_SEATS joins", () => {
    const names = ["alice", "bob", "carol", "dave", "erin", "frank"];
    let lobby = emptyLobby();
    assert.equal(isLobbyFull(lobby), false);
    for (const name of names) {
      lobby = join(lobby, name, BUY_IN);
    }
    assert.equal(lobby.seats.length, MAX_SEATS);
    assert.equal(isLobbyFull(lobby), true);
  });
});
