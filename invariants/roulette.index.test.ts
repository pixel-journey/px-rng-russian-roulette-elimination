import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { disconnect, forfeitExpired, graceLeft, join, spin, start, emptyLobby, BUY_IN } from "./roulette.ts";

function seated() {
  let lobby = emptyLobby();
  for (const name of ["alice", "bob", "carol"]) lobby = join(lobby, name, BUY_IN);
  return start(lobby);
}

function entropy(head: string): string {
  return head.padStart(16, "0") + "0".repeat(48);
}

describe("three and zero hit the same seat, and grace lasts through 1059", () => {
  it("maps entropy 0 and 3 onto alice", () => {
    assert.equal(spin(seated(), entropy("0")).eliminated, "alice");
    assert.equal(spin(seated(), entropy("3")).eliminated, "alice");
    assert.equal(spin(seated(), entropy("1")).eliminated, "bob");
    assert.equal(spin(seated(), entropy("2")).eliminated, "carol");
  });

  it("keeps the seat at 1059 and forfeits it at 1060", () => {
    const lobby = disconnect(seated(), "bob", 1000);
    const seat = lobby.seats.find((s) => s.owner === "bob");
    if (!seat) throw new Error("missing bob");
    assert.equal(graceLeft(seat, 1059), 1);
    assert.equal(forfeitExpired(lobby, 1059).seats.find((s) => s.owner === "bob")?.status, "disconnected");
    assert.equal(graceLeft(seat, 1060), 0);
    assert.equal(forfeitExpired(lobby, 1060).seats.find((s) => s.owner === "bob")?.status, "eliminated");
  });
});
