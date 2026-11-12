export { ERROR_NOT_STANDARDIZED_MESSAGE, ERROR_NOT_STANDARDIZED_STATUS, } from "../comment-variables/items.js";
export { successFalse, successTrue, typeError, typeWarning, } from "./constants/index.js";
export { makeSuccessFalseTypeError, makeSuccessFalseTypeWarning, makeErrorTypeError, makeErrorTypeWarning, showVSCodeError, treatVSCodeErrors, logCLIError, escapeRegex, trimStringWithLimit, spaceOutESLintMessage, highlightFirstLineOfCode, pathExistsAsAFile, pathExistsAsADirectory, adaptESLintLineToVSCode, adaptESLintColumnToVSCode, getVSCodePositionsFromESLintLoc, makeVSCodeRangeFromESLintLOC, } from "./utilities/index.js";
export { atHandTemplateFunction } from "../../comment-variables/template-functions/en/at-hand.js";
export { commentVariablesData } from "../comment-variables/public.js";
export type { ErrorTypeErrorType, ErrorTypeWarningType, } from "../types/index.ts";
