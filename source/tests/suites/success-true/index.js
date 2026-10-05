import { describe, it } from "node:test";
import assert from "node:assert";

import {
  // miscellaneous
  TRUE,
  // object identifiers
  SUCCESS_TRUE_IDENTIFIER,
  SUCCESS_IDENTIFIER,
} from "../../../comment-variables/items.js";

/**
 * @typedef {import("../../../types/index.ts").SuccessTrueType} SuccessTrue
 */

/* successTrueSuite */

export const successTrueSuite = (/** @type {SuccessTrue} */ successTrue) => {
  describe(SUCCESS_TRUE_IDENTIFIER, () => {
    // initial tests

    it(`should be an object`, () => {
      const successTrueType = typeof successTrue;
      assert.strictEqual(successTrueType, "object");
    });

    it(`should have a value of \`${TRUE}\` at its \`${SUCCESS_IDENTIFIER}\` key`, () => {
      const successTrueSuccessKeyValue = successTrue.success;
      assert.strictEqual(successTrueSuccessKeyValue, true);
    });

    it(`should have no other keys than its \`${SUCCESS_IDENTIFIER}\` key`, () => {
      const successTrueKeys = Object.keys(successTrue);
      const successTrueKeysLength = successTrueKeys.length;
      assert.strictEqual(successTrueKeysLength, 1);
    });
  });
};
