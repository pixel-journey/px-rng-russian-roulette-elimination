import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { BUY_IN, emptyLobby, isLobbyFull, join, MAX_SEATS } from "./roulette.ts";

describe("isLobbyFull", () => {
  it("is false until MAX_SEATS joins", () => {
    let lobby = emptyLobby();
    assert.equal(isLobbyFull(lobby), false);
    for (let i = 0; i < MAX_SEATS; i++) {
      lobby = join(lobby, `player${i}`, BUY_IN);
    }
    assert.equal(lobby.seats.length, MAX_SEATS);
    assert.equal(isLobbyFull(lobby), true);
  });
});
