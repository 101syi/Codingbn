// import { describe, it, test, expect } from "vitest";
import { test } from "node:test";
import assert from "node:assert/strict";
import { filterRoster } from "../src/filterRoster.js";
import { roster } from "../src/pokemon.js";

function ids(records) {
    return records.map((pokemon) => pokemon.id);
}

// describe("filterRoster", () => {
//     test("squ and Water match Squirtle", () => {
//         const actual = ids(filterRoster(roster, "squ", "Water"));
//         expect(actual).toEqual([7]);
    // });
    test("squ and Water match Squirtle", () => {
        const actual = ids(filterRoster(roster, "squ", "Water", "Name A-Z"));
        assert.deepStrictEqual(actual, [7]);
    });

    test("squ and Fire have no match", () => {
        const actual = ids(filterRoster(roster, "squ", "Fire", "Name A-Z"));
        assert.deepStrictEqual(actual, []);
    });

    test("search ignores extra spaces and capital letters", () => {
        const actual = ids(filterRoster(roster, " SQU ", "All", "Name A-Z"));
        assert.deepStrictEqual(actual, [7]);
    });

    test("blank search and All show the full roster", () => {
        const actual = ids(filterRoster(roster, "", "All", "Pokedex Number"));
        assert.deepStrictEqual(actual, [1, 4, 7,35,74,133,37,54]);
    });
// });
