import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  BUY_IN,
  aliveCount,
  disconnect,
  emptyLobby,
  graceLeft,
  join,
  start,
} from "./roulette.ts";

describe("aliveCount / graceLeft", () => {
  it("drops from 2 to 1 on disconnect and grace is 40 after 20s", () => {
    let lobby = join(emptyLobby(), "alice", BUY_IN);
    lobby = join(lobby, "bob", BUY_IN);
    lobby = start(lobby);
    assert.equal(aliveCount(lobby), 2);
    lobby = disconnect(lobby, "alice", 1000);
    assert.equal(aliveCount(lobby), 1);
    const seat = lobby.seats.find((s) => s.owner === "alice")!;
    assert.equal(graceLeft(seat, 1020), 40);
    assert.equal(graceLeft(seat, 1060), 0);
  });
});
