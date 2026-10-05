import { describe, it } from "node:test";
import assert from "node:assert";

import {
  // function identifiers
  LOG_CLI_ERROR_IDENTIFIER,
} from "../../../comment-variables/items.js";

/**
 * @typedef {import("../../../types/index.ts").LogCLIErrorType} LogCLIError
 */

/* logCLIErrorSuite */

export const logCLIErrorSuite = (/** @type {LogCLIError} */ logCLIError) => {
  describe(LOG_CLI_ERROR_IDENTIFIER, () => {
    // initial tests

    it(`should be a function`, () => {
      const logCLIErrorType = typeof logCLIError;
      assert.strictEqual(logCLIErrorType, "function");
    });

    it.skip(`should be named \`${LOG_CLI_ERROR_IDENTIFIER}\``, () => {
      const logCLIErrorName = logCLIError.name;
      assert.strictEqual(logCLIErrorName, LOG_CLI_ERROR_IDENTIFIER);
    });
  });
};
