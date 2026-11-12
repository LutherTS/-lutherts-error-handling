import type * as vscode from "vscode";
import type { TSESTree } from "@typescript-eslint/utils";
import type { ERROR_NOT_STANDARDIZED_MESSAGE, ERROR_NOT_STANDARDIZED_STATUS } from "../comment-variables/items.js";
import type { successFalse, successTrue, typeError, typeWarning, makeSuccessFalseTypeError, makeSuccessFalseTypeWarning, makeErrorTypeError, makeErrorTypeWarning, showVSCodeError, treatVSCodeErrors, logCLIError, escapeRegex, trimStringWithLimit, spaceOutESLintMessage, highlightFirstLineOfCode, pathExistsAsAFile, pathExistsAsADirectory } from "../library/index.js";
export type VSCode = typeof vscode;
export type { SourceCode } from "eslint";
export type SourceLocation = TSESTree.SourceLocation;
export type { Range, Position } from "vscode";
export type SuccessFalseType = typeof successFalse;
export type SuccessTrueType = typeof successTrue;
export type TypeErrorType = typeof typeError;
export type TypeWarningType = typeof typeWarning;
export type ErrorNotStandardizedMessage = typeof ERROR_NOT_STANDARDIZED_MESSAGE;
export type ErrorNotStandardizedStatus = typeof ERROR_NOT_STANDARDIZED_STATUS;
export type MakeSuccessFalseTypeErrorType = typeof makeSuccessFalseTypeError;
export type MakeSuccessFalseTypeWarningType = typeof makeSuccessFalseTypeWarning;
export type MakeErrorTypeErrorType = typeof makeErrorTypeError;
export type MakeErrorTypeWarningType = typeof makeErrorTypeWarning;
/**
 * $COMMENT#_LUTHERTS_ERROR_HANDLING#TSDOC#SRC#LIB#TYPES#PUBLIC#ERRORTYPEERROR
 * @public $COMMENT#_LUTHERTS_ERROR_HANDLING#PUBLIC#ERRORTYPEERRORTYPE
 */
export type ErrorTypeErrorType<T extends string, U extends string> = ReturnType<typeof makeErrorTypeError<T, U>>;
/**
 * $COMMENT#_LUTHERTS_ERROR_HANDLING#TSDOC#SRC#LIB#TYPES#PUBLIC#ERRORTYPEWARNING
 * @public $COMMENT#_LUTHERTS_ERROR_HANDLING#PUBLIC#ERRORTYPEWARNINGTYPE
 */
export type ErrorTypeWarningType<T extends string, U extends string> = ReturnType<typeof makeErrorTypeWarning<T, U>>;
export type ShowVSCodeErrorType = typeof showVSCodeError;
export type TreatVSCodeErrorsType = typeof treatVSCodeErrors;
export type LogCLIErrorType = typeof logCLIError;
export type EscapeRegexType = typeof escapeRegex;
export type TrimStringWithLimitType = typeof trimStringWithLimit;
export type SpaceOutESLintMessageType = typeof spaceOutESLintMessage;
export type HighlightFirstLineOfCodeType = typeof highlightFirstLineOfCode;
export type PathExistsAsAFileType = typeof pathExistsAsAFile;
export type PathExistsAsADirectoryType = typeof pathExistsAsADirectory;
