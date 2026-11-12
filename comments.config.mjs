/** @private */
export const resolvedConfigData = /** @type {const} */ ({
  "en": {
    "tsDoc": {
      "src": {
        "comvar": {
          "items": {
            "public": {
              "ERROR_NOT_STANDARDIZED_STATUS": {
                "key": "EN#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#ERROR_NOT_STANDARDIZED_STATUS",
                "value": "\"The error encountered is not standardized.\""
              }
            }
          }
        },
        "lib": {
          "consts": {
            "public": {
              "successFalse": {
                "key": "EN#TSDOC#SRC#LIB#CONSTS#PUBLIC#SUCCESSFALSE",
                "value": "Apply last with  `...successFalse` to ensure that `success: false` sits at the top of its object's type definition, like `{propertyA, propertyB, ...successFalse}`."
              },
              "successTrue": {
                "key": "EN#TSDOC#SRC#LIB#CONSTS#PUBLIC#SUCCESSTRUE",
                "value": "Apply last with  `...successTrue` to ensure that `success: true` sits at the top of its object's type definition, like `{propertyA, propertyB, ...successTrue}`."
              },
              "typeError": {
                "key": "EN#TSDOC#SRC#LIB#CONSTS#PUBLIC#TYPEERROR",
                "value": "Apply last with  `...typeError` to ensure that `type: error` sits at the top of its object's type definition, like `{propertyA, propertyB, ...typeError}`."
              },
              "typeWarning": {
                "key": "EN#TSDOC#SRC#LIB#CONSTS#PUBLIC#TYPEWARNING",
                "value": "Apply last with  `...typeWarning` to ensure that `type: warning` sits at the top of its object's type definition, like `{propertyA, propertyB, ...typeWarning}`."
              }
            }
          },
          "defs": {
            "utils": {
              "public": {
                "makeSuccessFalseTypeError": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKESUCCESSFALSETYPEERROR",
                  "value": "Makes a `{success: false}` object with a single error in its `errors` array of `{type: error}` based on the `message` it is meant to display and on the `status` it is meant to have."
                },
                "makeSuccessFalseTypeWarning": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKESUCCESSFALSETYPEWARNING",
                  "value": "Makes a `{success: false}` object with a single error in its `errors` array of `{type: warning}` based on the `message` it is meant to display and on the `status` it is meant to have."
                },
                "makeErrorTypeError": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKEERRORTYPEERROR",
                  "value": "Makes an error object of `{type: error}` based on the `message` it is meant to display and on the `status` it is meant to have."
                },
                "makeErrorTypeWarning": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKEERRORTYPEWARNING",
                  "value": "Makes an error object of `{type: warning}` based on the `message` it is meant to display and on the `status` it is meant to have."
                },
                "showVSCodeError": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#SHOWVSCODEERROR",
                  "value": "Shows an error or warning message via VS Code's toast system depending on the `type` of the error provided."
                },
                "treatVSCodeErrors": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#TREATVSCODEERRORS",
                  "value": "Displays a set amount of errors via the `vscode.window.showErrorMessage` method (through the `showVSCodeError` utility)."
                },
                "logCLIError": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#LOGCLIERROR",
                  "value": "Shows an error or warning message via the CLI's `console.error` or `console.warn` method depending on the `type` of the error provided."
                },
                "escapeRegex": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#ESCAPEREGEX",
                  "value": "Escapes all regex characters with a `\"\\\"` in a string to prepare said string for use in a regex."
                },
                "trimStringWithLimit": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#TRIMSTRINGWITHLIMIT",
                  "value": "Trims a string with an ellipsis based on a provided length limit."
                },
                "spaceOutESLintMessage": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#SPACEOUTESLINTMESSAGE",
                  "value": "Adds a single space to the end of a string, notably in the context of ESLint rule messages."
                },
                "highlightFirstLineOfCode": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#HIGHLIGHTFIRSTLINEOFCODE",
                  "value": "Highlights the first line of code of a file via its ESLint `SourceCode` object to illustrate general linting errors."
                },
                "pathExistsAsAFile": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#PATHEXISTSASAFILE",
                  "value": "Tells if a path actually exists as a file."
                },
                "pathExistsAsADirectory": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#PATHEXISTSASADIRECTORY",
                  "value": "Tells if a path actually exists as a directory."
                },
                "adaptESLintLineToVSCode": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#ADAPTESLINTLINETOVSCODE",
                  "value": "Adapts an ESLint line number to a VS Code line number, meaning from 1-based to 1-based. (No changes, but this utility centralizes the behavior just in case.)"
                },
                "adaptESLintColumnToVSCode": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#ADAPTESLINTCOLUMNTOVSCODE",
                  "value": "Adapts an ESLint column number to a VS Code column number, meaning from 0-based to 1-based."
                },
                "adaptVSCodeLineColumnToZeroBased": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#ADAPTVSCODELINECOLUMNTOZEROBASED",
                  "value": "Adapts a VS Code line or column number from 1-based to 0-based in order to be passed as an argument to `new vscode.Position`."
                },
                "getVSCodePositionsFromESLintLoc": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#GETVSCODEPOSITIONSFROMESLINTLOC",
                  "value": "Turns an ESLint `SourceLocation` instance into its respective start and end positions in VS Code."
                },
                "makeVSCodeRangeFromESLintLOC": {
                  "key": "EN#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKEVSCODERANGEFROMESLINTLOC",
                  "value": "Turns an ESLint `SourceLocation` instance into a `vscode.Range` instance."
                }
              }
            }
          },
          "params": {
            "utils": {
              "public": {
                "message": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#MESSAGE",
                  "value": "The human-readable message of the error."
                },
                "status": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#STATUS",
                  "value": "The static status text of the error."
                },
                "vscode": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#VSCODE",
                  "value": "The VS Code API instance at hand, living in the VS Code Extension Host (and not in the extension's Node modules)."
                },
                "error": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#ERROR",
                  "value": "The error object at hand, with either the value `\"error\"` or `\"warning\"` at its `type` key."
                },
                "errors": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#ERRORS",
                  "value": "The array of errors to be displayed."
                },
                "numberOfErrors": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#NUMBEROFERRORS",
                  "value": "The number of errors to be displayed, instantiated at `3` by default to match the maximum amount of error messages VS Code displays simultaneously."
                },
                "string": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#STRING",
                  "value": "The string at hand."
                },
                "limit": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#LIMIT",
                  "value": "The provided length limit. The string will be trimmed if its length is strictly superior to this given number."
                },
                "sourceCode": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#SOURCECODE",
                  "value": "The file's `SourceCode` object at hand."
                },
                "absolutePath": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#ABSOLUTEPATH",
                  "value": "The absolute path at hand."
                },
                "line": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#LINE",
                  "value": "An ESLint line number."
                },
                "column": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#COLUMN",
                  "value": "An ESLint column number."
                },
                "lineColumn": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#LINECOLUMN",
                  "value": "A VS Code line or column number."
                },
                "sourceLocation": {
                  "key": "EN#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#SOURCELOCATION",
                  "value": "The `SourceLocation` instance at hand."
                }
              }
            }
          },
          "returns": {
            "utils": {
              "public": {
                "makeSuccessFalseTypeError": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKESUCCESSFALSETYPEERROR",
                  "value": "A `{success: false}` object with a single error in its `errors` array of `{type: error}`."
                },
                "makeSuccessFalseTypeWarning": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKESUCCESSFALSETYPEWARNING",
                  "value": "A `{success: false}` object with a single error in its `errors` array of `{type: warning}`."
                },
                "makeErrorTypeError": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKEERRORTYPEERROR",
                  "value": "An error object of `{type: error}`."
                },
                "makeErrorTypeWarning": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKEERRORTYPEWARNING",
                  "value": "An error object of `{type: warning}`."
                },
                "showVSCodeError": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#SHOWVSCODEERROR",
                  "value": "Void."
                },
                "treatVSCodeErrors": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#TREATVSCODEERRORS",
                  "value": "Void."
                },
                "logCLIError": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#LOGCLIERROR",
                  "value": "Void."
                },
                "escapeRegex": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#ESCAPEREGEX",
                  "value": "The string with regex characters escaped."
                },
                "trimStringWithLimit": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#TRIMSTRINGWITHLIMIT",
                  "value": "The provided string if its length is lower or equal to the provided length limit; a trimmed version of that string otherwise."
                },
                "spaceOutESLintMessage": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#SPACEOUTESLINTMESSAGE",
                  "value": "The string spaced out, so that an ESLint rule message shown on hovered reports has a bit of breathing room before its plugin name and rule name are suffixed."
                },
                "highlightFirstLineOfCode": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#HIGHLIGHTFIRSTLINEOFCODE",
                  "value": "A `SourceLocation` object (`loc`) as the effective range of the file's first line of code."
                },
                "pathExistsAsAFile": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#PATHEXISTSASAFILE",
                  "value": "`true` if the path is a file, `false` otherwise."
                },
                "pathExistsAsADirectory": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#PATHEXISTSASADIRECTORY",
                  "value": "`true` if the path is a directory, `false` otherwise."
                },
                "adaptESLintLineToVSCode": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#ADAPTESLINTLINETOVSCODE",
                  "value": "The adapted VS Code line number."
                },
                "adaptESLintColumnToVSCode": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#ADAPTESLINTCOLUMNTOVSCODE",
                  "value": "The adapted VS Code column number."
                },
                "adaptVSCodeLineColumnToZeroBased": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#ADAPTVSCODELINECOLUMNTOZEROBASED",
                  "value": "The adapted VS Code line or column number."
                },
                "getVSCodePositionsFromESLintLoc": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#GETVSCODEPOSITIONSFROMESLINTLOC",
                  "value": "An object with the obtained start and end `vscode.Position` instances as properties."
                },
                "makeVSCodeRangeFromESLintLOC": {
                  "key": "EN#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKEVSCODERANGEFROMESLINTLOC",
                  "value": "The `vscode.Range` instance."
                }
              }
            }
          },
          "types": {
            "public": {
              "errorTypeError": {
                "key": "EN#TSDOC#SRC#LIB#TYPES#PUBLIC#ERRORTYPEERROR",
                "value": "The universal shape of an error of `{type: error}` satisfying this error-handling library."
              },
              "errorTypeWarning": {
                "key": "EN#TSDOC#SRC#LIB#TYPES#PUBLIC#ERRORTYPEWARNING",
                "value": "The universal shape of an error of `{type: warning}` satisfying this error-handling library."
              }
            }
          }
        }
      }
    },
    "templateFunctions": {
      "atHand": {
        "string": {
          "key": "EN#TEMPLATEFUNCTIONS#ATHAND#STRING",
          "value": "The string at hand."
        },
        "sourceCode": {
          "key": "EN#TEMPLATEFUNCTIONS#ATHAND#SOURCECODE",
          "value": "The file's `SourceCode` object at hand."
        },
        "absolutePath": {
          "key": "EN#TEMPLATEFUNCTIONS#ATHAND#ABSOLUTEPATH",
          "value": "The absolute path at hand."
        },
        "sourceLocation": {
          "key": "EN#TEMPLATEFUNCTIONS#ATHAND#SOURCELOCATION",
          "value": "The `SourceLocation` instance at hand."
        }
      },
      "applyLast": {
        "successFalse": {
          "key": "EN#TEMPLATEFUNCTIONS#APPLYLAST#SUCCESSFALSE",
          "value": "Apply last with  `...successFalse` to ensure that `success: false` sits at the top of its object's type definition, like `{propertyA, propertyB, ...successFalse}`."
        },
        "successTrue": {
          "key": "EN#TEMPLATEFUNCTIONS#APPLYLAST#SUCCESSTRUE",
          "value": "Apply last with  `...successTrue` to ensure that `success: true` sits at the top of its object's type definition, like `{propertyA, propertyB, ...successTrue}`."
        },
        "typeError": {
          "key": "EN#TEMPLATEFUNCTIONS#APPLYLAST#TYPEERROR",
          "value": "Apply last with  `...typeError` to ensure that `type: error` sits at the top of its object's type definition, like `{propertyA, propertyB, ...typeError}`."
        },
        "typeWarning": {
          "key": "EN#TEMPLATEFUNCTIONS#APPLYLAST#TYPEWARNING",
          "value": "Apply last with  `...typeWarning` to ensure that `type: warning` sits at the top of its object's type definition, like `{propertyA, propertyB, ...typeWarning}`."
        }
      },
      "defMakeSuccessFalseType": {
        "error": {
          "key": "EN#TEMPLATEFUNCTIONS#DEFMAKESUCCESSFALSETYPE#ERROR",
          "value": "Makes a `{success: false}` object with a single error in its `errors` array of `{type: error}` based on the `message` it is meant to display and on the `status` it is meant to have."
        },
        "warning": {
          "key": "EN#TEMPLATEFUNCTIONS#DEFMAKESUCCESSFALSETYPE#WARNING",
          "value": "Makes a `{success: false}` object with a single error in its `errors` array of `{type: warning}` based on the `message` it is meant to display and on the `status` it is meant to have."
        }
      },
      "defMakeErrorType": {
        "error": {
          "key": "EN#TEMPLATEFUNCTIONS#DEFMAKEERRORTYPE#ERROR",
          "value": "Makes an error object of `{type: error}` based on the `message` it is meant to display and on the `status` it is meant to have."
        },
        "warning": {
          "key": "EN#TEMPLATEFUNCTIONS#DEFMAKEERRORTYPE#WARNING",
          "value": "Makes an error object of `{type: warning}` based on the `message` it is meant to display and on the `status` it is meant to have."
        }
      },
      "defPathExistsAsA": {
        "file": {
          "key": "EN#TEMPLATEFUNCTIONS#DEFPATHEXISTSASA#FILE",
          "value": "Tells if a path actually exists as a file."
        },
        "directory": {
          "key": "EN#TEMPLATEFUNCTIONS#DEFPATHEXISTSASA#DIRECTORY",
          "value": "Tells if a path actually exists as a directory."
        }
      },
      "returnMakeSuccessFalseType": {
        "error": {
          "key": "EN#TEMPLATEFUNCTIONS#RETURNMAKESUCCESSFALSETYPE#ERROR",
          "value": "A `{success: false}` object with a single error in its `errors` array of `{type: error}`."
        },
        "warning": {
          "key": "EN#TEMPLATEFUNCTIONS#RETURNMAKESUCCESSFALSETYPE#WARNING",
          "value": "A `{success: false}` object with a single error in its `errors` array of `{type: warning}`."
        }
      },
      "returnMakeErrorType": {
        "error": {
          "key": "EN#TEMPLATEFUNCTIONS#RETURNMAKEERRORTYPE#ERROR",
          "value": "An error object of `{type: error}`."
        },
        "warning": {
          "key": "EN#TEMPLATEFUNCTIONS#RETURNMAKEERRORTYPE#WARNING",
          "value": "An error object of `{type: warning}`."
        }
      },
      "returnPathExistsAsA": {
        "file": {
          "key": "EN#TEMPLATEFUNCTIONS#RETURNPATHEXISTSASA#FILE",
          "value": "`true` if the path is a file, `false` otherwise."
        },
        "directory": {
          "key": "EN#TEMPLATEFUNCTIONS#RETURNPATHEXISTSASA#DIRECTORY",
          "value": "`true` if the path is a directory, `false` otherwise."
        }
      },
      "errorType": {
        "error": {
          "key": "EN#TEMPLATEFUNCTIONS#ERRORTYPE#ERROR",
          "value": "The universal shape of an error of `{type: error}` satisfying this error-handling library."
        },
        "warning": {
          "key": "EN#TEMPLATEFUNCTIONS#ERRORTYPE#WARNING",
          "value": "The universal shape of an error of `{type: warning}` satisfying this error-handling library."
        }
      }
    },
    "composedVariablesExclusives": {
      "words": {
        "success": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#SUCCESS",
          "value": "success"
        },
        "false": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#FALSE",
          "value": "false"
        },
        "true": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#TRUE",
          "value": "true"
        },
        "type": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#TYPE",
          "value": "type"
        },
        "error": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#ERROR",
          "value": "error"
        },
        "warning": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#WARNING",
          "value": "warning"
        },
        "message": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#MESSAGE",
          "value": "message"
        },
        "status": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#STATUS",
          "value": "status"
        },
        "errors": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#ERRORS",
          "value": "errors"
        },
        "file": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#FILE",
          "value": "file"
        },
        "directory": {
          "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#WORDS#DIRECTORY",
          "value": "directory"
        }
      },
      "phrases": {},
      "runtimeVariables": {
        "errors": {
          "messages": {
            "errorNotStandardized": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#MESSAGES#ERRORNOTSTANDARDIZED",
              "value": "The error encountered is not standardized."
            }
          },
          "statuses": {
            "errorNotStandardized": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#STATUSES#ERRORNOTSTANDARDIZED",
              "value": "ERROR_NOT_STANDARDIZED"
            }
          },
          "types": {
            "error": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#TYPES#ERROR",
              "value": "error"
            },
            "warning": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#ERRORS#TYPES#WARNING",
              "value": "warning"
            }
          }
        },
        "defaults": {
          "numberOfErrors": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#DEFAULTS#NUMBEROFERRORS",
            "value": "3"
          }
        },
        "miscellaneous": {
          "ellipsis": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MISCELLANEOUS#ELLIPSIS",
            "value": "..."
          },
          "true": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MISCELLANEOUS#TRUE",
            "value": "true"
          },
          "false": {
            "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#MISCELLANEOUS#FALSE",
            "value": "false"
          }
        },
        "identifiers": {
          "strings": {
            "errorNotStandardizedMessage": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#ERRORNOTSTANDARDIZEDMESSAGE",
              "value": "ERROR_NOT_STANDARDIZED_MESSAGE"
            },
            "errorNotStandardizedStatus": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#ERRORNOTSTANDARDIZEDSTATUS",
              "value": "ERROR_NOT_STANDARDIZED_STATUS"
            },
            "ellipsis": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#STRINGS#ELLIPSIS",
              "value": "ELLIPSIS"
            }
          },
          "objects": {
            "successFalse": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#OBJECTS#SUCCESSFALSE",
              "value": "successFalse"
            },
            "successTrue": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#OBJECTS#SUCCESSTRUE",
              "value": "successTrue"
            },
            "typeError": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#OBJECTS#TYPEERROR",
              "value": "typeError"
            },
            "typeWarning": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#OBJECTS#TYPEWARNING",
              "value": "typeWarning"
            }
          },
          "functions": {
            "makeSuccessFalseTypeError": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#MAKESUCCESSFALSETYPEERROR",
              "value": "makeSuccessFalseTypeError"
            },
            "makeSuccessFalseTypeWarning": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#MAKESUCCESSFALSETYPEWARNING",
              "value": "makeSuccessFalseTypeWarning"
            },
            "makeErrorTypeError": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#MAKEERRORTYPEERROR",
              "value": "makeErrorTypeError"
            },
            "makeErrorTypeWarning": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#MAKEERRORTYPEWARNING",
              "value": "makeErrorTypeWarning"
            },
            "showVSCodeError": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#SHOWVSCODEERROR",
              "value": "showVSCodeError"
            },
            "treatVSCodeErrors": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#TREATVSCODEERRORS",
              "value": "treatVSCodeErrors"
            },
            "logCLIError": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#LOGCLIERROR",
              "value": "logCLIError"
            },
            "escapeRegex": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#ESCAPEREGEX",
              "value": "escapeRegex"
            },
            "trimStringWithLimit": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#TRIMSTRINGWITHLIMIT",
              "value": "trimStringWithLimit"
            },
            "spaceOutESLintMessage": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#SPACEOUTESLINTMESSAGE",
              "value": "spaceOutESLintMessage"
            },
            "highlightFirstLineOfCode": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#HIGHLIGHTFIRSTLINEOFCODE",
              "value": "highlightFirstLineOfCode"
            },
            "pathExistsAsAFile": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#PATHEXISTSASAFILE",
              "value": "pathExistsAsAFile"
            },
            "pathExistsAsADirectory": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#FUNCTIONS#PATHEXISTSASADIRECTORY",
              "value": "pathExistsAsADirectory"
            }
          },
          "arguments": {
            "message": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#ARGUMENTS#MESSAGE",
              "value": "message"
            },
            "status": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#ARGUMENTS#STATUS",
              "value": "status"
            }
          },
          "properties": {
            "success": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#SUCCESS",
              "value": "success"
            },
            "type": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#TYPE",
              "value": "type"
            },
            "errors": {
              "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#RUNTIMEVARIABLES#IDENTIFIERS#PROPERTIES#ERRORS",
              "value": "errors"
            }
          }
        }
      },
      "success_false": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#SUCCESS_FALSE",
        "value": "success: false"
      },
      "success_true": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#SUCCESS_TRUE",
        "value": "success: true"
      },
      "type_error": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#TYPE_ERROR",
        "value": "type: error"
      },
      "type_warning": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#TYPE_WARNING",
        "value": "type: warning"
      },
      "_applyLastWith": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_APPLYLASTWITH",
        "value": "Apply last with"
      },
      "toEnsure": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#TOENSURE",
        "value": "to ensure that"
      },
      "sitsAtTopLike": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#SITSATTOPLIKE",
        "value": "sits at the top of its object's type definition, like"
      },
      "propApropB": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#PROPAPROPB",
        "value": "propertyA, propertyB"
      },
      "singleError": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#SINGLEERROR",
        "value": "single error in its `errors` array"
      },
      "errorObject": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#ERROROBJECT",
        "value": "error object"
      },
      "basedOnMessageAndStatus": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#BASEDONMESSAGEANDSTATUS",
        "value": "based on the `message` it is meant to display and on the `status` it is meant to have"
      },
      "atHand": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#ATHAND",
        "value": "at hand"
      },
      "_Void": {
        "key": "EN#COMPOSEDVARIABLESEXCLUSIVES#_VOID",
        "value": "Void"
      }
    },
    "sharedVariables": {
      "words": {
        "error": {
          "key": "EN#SHAREDVARIABLES#WORDS#ERROR",
          "value": "error"
        },
        "warning": {
          "key": "EN#SHAREDVARIABLES#WORDS#WARNING",
          "value": "warning"
        },
        "success": {
          "key": "EN#SHAREDVARIABLES#WORDS#SUCCESS",
          "value": "success"
        },
        "type": {
          "key": "EN#SHAREDVARIABLES#WORDS#TYPE",
          "value": "type"
        },
        "errors": {
          "key": "EN#SHAREDVARIABLES#WORDS#ERRORS",
          "value": "errors"
        },
        "message": {
          "key": "EN#SHAREDVARIABLES#WORDS#MESSAGE",
          "value": "message"
        },
        "status": {
          "key": "EN#SHAREDVARIABLES#WORDS#STATUS",
          "value": "status"
        }
      },
      "phrases": {},
      "wordsAndPhrases": {
        "public": {
          "words": {},
          "phrases": {}
        }
      },
      "public": {
        "errors": {
          "messages": {
            "errorNotStandardized": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#MESSAGES#ERRORNOTSTANDARDIZED",
              "value": "The error encountered is not standardized."
            }
          },
          "statuses": {
            "errorNotStandardized": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#ERRORNOTSTANDARDIZED",
              "value": "ERROR_NOT_STANDARDIZED"
            }
          },
          "types": {
            "error": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#TYPES#ERROR",
              "value": "error"
            },
            "warning": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#ERRORS#TYPES#WARNING",
              "value": "warning"
            }
          }
        },
        "defaults": {
          "numberOfErrors": {
            "key": "EN#SHAREDVARIABLES#PUBLIC#DEFAULTS#NUMBEROFERRORS",
            "value": "3"
          }
        },
        "identifiers": {
          "strings": {
            "errorNotStandardizedMessage": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#ERRORNOTSTANDARDIZEDMESSAGE",
              "value": "ERROR_NOT_STANDARDIZED_MESSAGE"
            },
            "errorNotStandardizedStatus": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#ERRORNOTSTANDARDIZEDSTATUS",
              "value": "ERROR_NOT_STANDARDIZED_STATUS"
            }
          },
          "objects": {
            "successFalse": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#SUCCESSFALSE",
              "value": "successFalse"
            },
            "successTrue": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#SUCCESSTRUE",
              "value": "successTrue"
            },
            "typeError": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#TYPEERROR",
              "value": "typeError"
            },
            "typeWarning": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#TYPEWARNING",
              "value": "typeWarning"
            }
          },
          "functions": {
            "makeSuccessFalseTypeError": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#MAKESUCCESSFALSETYPEERROR",
              "value": "makeSuccessFalseTypeError"
            },
            "makeSuccessFalseTypeWarning": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#MAKESUCCESSFALSETYPEWARNING",
              "value": "makeSuccessFalseTypeWarning"
            },
            "makeErrorTypeError": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#MAKEERRORTYPEERROR",
              "value": "makeErrorTypeError"
            },
            "makeErrorTypeWarning": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#MAKEERRORTYPEWARNING",
              "value": "makeErrorTypeWarning"
            },
            "showVSCodeError": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#SHOWVSCODEERROR",
              "value": "showVSCodeError"
            },
            "treatVSCodeErrors": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#TREATVSCODEERRORS",
              "value": "treatVSCodeErrors"
            },
            "logCLIError": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#LOGCLIERROR",
              "value": "logCLIError"
            },
            "escapeRegex": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#ESCAPEREGEX",
              "value": "escapeRegex"
            },
            "trimStringWithLimit": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#TRIMSTRINGWITHLIMIT",
              "value": "trimStringWithLimit"
            },
            "spaceOutESLintMessage": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#SPACEOUTESLINTMESSAGE",
              "value": "spaceOutESLintMessage"
            },
            "highlightFirstLineOfCode": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#HIGHLIGHTFIRSTLINEOFCODE",
              "value": "highlightFirstLineOfCode"
            },
            "pathExistsAsAFile": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#PATHEXISTSASAFILE",
              "value": "pathExistsAsAFile"
            },
            "pathExistsAsADirectory": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#PATHEXISTSASADIRECTORY",
              "value": "pathExistsAsADirectory"
            }
          },
          "arguments": {
            "message": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#MESSAGE",
              "value": "message"
            },
            "status": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#STATUS",
              "value": "status"
            }
          },
          "properties": {
            "success": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#SUCCESS",
              "value": "success"
            },
            "type": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#TYPE",
              "value": "type"
            },
            "errors": {
              "key": "EN#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#ERRORS",
              "value": "errors"
            }
          }
        }
      },
      "notRuntimeVariables": {
        "public": {
          "success_false": {
            "key": "EN#SHAREDVARIABLES#NOTRUNTIMEVARIABLES#PUBLIC#SUCCESS_FALSE",
            "value": "success: false"
          },
          "success_true": {
            "key": "EN#SHAREDVARIABLES#NOTRUNTIMEVARIABLES#PUBLIC#SUCCESS_TRUE",
            "value": "success: true"
          },
          "atHand": {
            "key": "EN#SHAREDVARIABLES#NOTRUNTIMEVARIABLES#PUBLIC#ATHAND",
            "value": "at hand"
          }
        }
      }
    }
  },
  "fr": {
    "tsDoc": {
      "src": {
        "comvar": {
          "items": {
            "public": {
              "ERROR_NOT_STANDARDIZED_STATUS": {
                "key": "FR#TSDOC#SRC#COMVAR#ITEMS#PUBLIC#ERROR_NOT_STANDARDIZED_STATUS",
                "value": "En anglais à l'exécution : \"The error encountered is not standardized.\""
              }
            }
          }
        },
        "lib": {
          "consts": {
            "public": {
              "successFalse": {
                "key": "FR#TSDOC#SRC#LIB#CONSTS#PUBLIC#SUCCESSFALSE",
                "value": "À apposer en dernier via  `...successFalse` pour s'assurer que `success: false` apparaisse au sommet de la définition du type de l'objet auquel il appartient, façon `{propertyA, propertyB, ...successFalse}`."
              },
              "successTrue": {
                "key": "FR#TSDOC#SRC#LIB#CONSTS#PUBLIC#SUCCESSTRUE",
                "value": "À apposer en dernier via  `...successTrue` pour s'assurer que `success: true` apparaisse au sommet de la définition du type de l'objet auquel il appartient, façon `{propertyA, propertyB, ...successTrue}`."
              },
              "typeError": {
                "key": "FR#TSDOC#SRC#LIB#CONSTS#PUBLIC#TYPEERROR",
                "value": "À apposer en dernier via  `...typeError` pour s'assurer que `type: error` apparaisse au sommet de la définition du type de l'objet auquel il appartient, façon `{propertyA, propertyB, ...typeError}`."
              },
              "typeWarning": {
                "key": "FR#TSDOC#SRC#LIB#CONSTS#PUBLIC#TYPEWARNING",
                "value": "À apposer en dernier via  `...typeWarning` pour s'assurer que `type: warning` apparaisse au sommet de la définition du type de l'objet auquel il appartient, façon `{propertyA, propertyB, ...typeWarning}`."
              }
            }
          },
          "defs": {
            "utils": {
              "public": {
                "makeSuccessFalseTypeError": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKESUCCESSFALSETYPEERROR",
                  "value": "Crée un objet `{success: false}` avec une seule erreur dans son array `errors` de `{type: error}` basée sur le `message` qu'elle doit montrer et sur le `status` qu'elle doit avoir."
                },
                "makeSuccessFalseTypeWarning": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKESUCCESSFALSETYPEWARNING",
                  "value": "Crée un objet `{success: false}` avec une seule erreur dans son array `errors` de `{type: warning}` basée sur le `message` qu'elle doit montrer et sur le `status` qu'elle doit avoir."
                },
                "makeErrorTypeError": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKEERRORTYPEERROR",
                  "value": "Crée un objet d'erreur de `{type: error}` dont l'erreur est basée sur le `message` qu'elle doit montrer et sur le `status` qu'elle doit avoir."
                },
                "makeErrorTypeWarning": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKEERRORTYPEWARNING",
                  "value": "Crée un objet d'erreur de `{type: warning}` dont l'erreur est basée sur le `message` qu'elle doit montrer et sur le `status` qu'elle doit avoir."
                },
                "showVSCodeError": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#SHOWVSCODEERROR",
                  "value": "Affiche un message d'erreur ou d'avertissement via le système de toasts de VS Code dépendamment du `type` de l'erreur fournie."
                },
                "treatVSCodeErrors": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#TREATVSCODEERRORS",
                  "value": "Affiche un nombre défini d'erreurs via la méthode `vscode.window.showErrorMessage` par le biais de l'utilitaire `showVSCodeError`."
                },
                "logCLIError": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#LOGCLIERROR",
                  "value": "Affiche un message d'erreur ou d'avertissement via les méthodes `console.error` et `console.warn` d'interface de ligne de commande dépendamment du `type` de l'erreur fournie."
                },
                "escapeRegex": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#ESCAPEREGEX",
                  "value": "Échappe tous les caractères regex d'une chaîne de caractères avec un `\"\\\"` pour préparer cette dernière à être utilisée dans une regex."
                },
                "trimStringWithLimit": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#TRIMSTRINGWITHLIMIT",
                  "value": "Tronque une chaîne de caractères par trois points de suspension en se basant sur la limite de longueur renseignée."
                },
                "spaceOutESLintMessage": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#SPACEOUTESLINTMESSAGE",
                  "value": "Ajoute un seul espace à la fin d'une chaîne de caractères, notamment pour les messages des règles ESLint."
                },
                "highlightFirstLineOfCode": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#HIGHLIGHTFIRSTLINEOFCODE",
                  "value": "Souligne la première ligne de code d'un fichier à partir de son objet `SourceCode` pour mettre en valeur ses erreurs générales d'analyse statique."
                },
                "pathExistsAsAFile": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#PATHEXISTSASAFILE",
                  "value": "Informe de l'existence d'un chemin en tant que fichier."
                },
                "pathExistsAsADirectory": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#PATHEXISTSASADIRECTORY",
                  "value": "Informe de l'existence d'un chemin en tant que dossier."
                },
                "adaptESLintLineToVSCode": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#ADAPTESLINTLINETOVSCODE",
                  "value": "Adapte un numéro de ligne ESLint en un numéro de ligne VS Code, de base 1 à base 1. (Aucun changement certes, mais l'utilitaire centralise ce comportement au cas où.)"
                },
                "adaptESLintColumnToVSCode": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#ADAPTESLINTCOLUMNTOVSCODE",
                  "value": "Adapte un numéro de colonne ESLint en un numéro de colonne VS Code, de base 0 à base 1."
                },
                "adaptVSCodeLineColumnToZeroBased": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#ADAPTVSCODELINECOLUMNTOZEROBASED",
                  "value": "Adapte un numéro de ligne ou de colonne VS Code de base 0 à base 1 pour pouvoir servir d'argument à `new vscode.Position`."
                },
                "getVSCodePositionsFromESLintLoc": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#GETVSCODEPOSITIONSFROMESLINTLOC",
                  "value": "Transforme une instance ESLint `SourceLocation` en ses positions de début et de fin respectives sur VS Code."
                },
                "makeVSCodeRangeFromESLintLOC": {
                  "key": "FR#TSDOC#SRC#LIB#DEFS#UTILS#PUBLIC#MAKEVSCODERANGEFROMESLINTLOC",
                  "value": "Transforme une instance ESLint `SourceLocation` en une instance `vscode.Range`."
                }
              }
            }
          },
          "params": {
            "utils": {
              "public": {
                "message": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#MESSAGE",
                  "value": "Le message en clair de l'erreur."
                },
                "status": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#STATUS",
                  "value": "Le texte statique du statut de l'erreur."
                },
                "vscode": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#VSCODE",
                  "value": "L'instance concernée de l'API VS Code, vivant dans VS Code Extension Host (et non dans les Node modules de l'extension)."
                },
                "error": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#ERROR",
                  "value": "L'objet d'erreur concerné, avec `\"error\"` ou `\"warning\"` pour valeur à sa clé `type`."
                },
                "errors": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#ERRORS",
                  "value": "La liste des erreurs qui doivent être affichées."
                },
                "numberOfErrors": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#NUMBEROFERRORS",
                  "value": "Le nombre d'erreurs à afficher, instantié à `3` par défaut en accord avec le nombre maximum de messages d'erreur que VS Code peut afficher simultanément."
                },
                "string": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#STRING",
                  "value": "La chaîne de caractères concernée."
                },
                "limit": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#LIMIT",
                  "value": "La limite de longueur renseignée. La chaîne de caractères sera tronquée si sa longueur est strictement supérieure à celle de ce nombre donné."
                },
                "sourceCode": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#SOURCECODE",
                  "value": "L'objet `SourceCode` du fichier concerné."
                },
                "absolutePath": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#ABSOLUTEPATH",
                  "value": "Le chemin absolu concerné."
                },
                "line": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#LINE",
                  "value": "Un numéro de ligne ESLint."
                },
                "column": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#COLUMN",
                  "value": "Un numéro de colonne ESLint."
                },
                "lineColumn": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#LINECOLUMN",
                  "value": "Un numéro de ligne ou de colonne VS Code."
                },
                "sourceLocation": {
                  "key": "FR#TSDOC#SRC#LIB#PARAMS#UTILS#PUBLIC#SOURCELOCATION",
                  "value": "L'instance `SourceLocation` concernée."
                }
              }
            }
          },
          "returns": {
            "utils": {
              "public": {
                "makeSuccessFalseTypeError": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKESUCCESSFALSETYPEERROR",
                  "value": "Un objet `{success: false}` avec une seule erreur dans son array `errors` de `{type: error}`."
                },
                "makeSuccessFalseTypeWarning": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKESUCCESSFALSETYPEWARNING",
                  "value": "Un objet `{success: false}` avec une seule erreur dans son array `errors` de `{type: warning}`."
                },
                "makeErrorTypeError": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKEERRORTYPEERROR",
                  "value": "Un objet d'erreur de `{type: error}`."
                },
                "makeErrorTypeWarning": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKEERRORTYPEWARNING",
                  "value": "Un objet d'erreur de `{type: warning}`."
                },
                "showVSCodeError": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#SHOWVSCODEERROR",
                  "value": "Void. (Aucun retour.)"
                },
                "treatVSCodeErrors": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#TREATVSCODEERRORS",
                  "value": "Void. (Aucun retour.)"
                },
                "logCLIError": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#LOGCLIERROR",
                  "value": "Void. (Aucun retour.)"
                },
                "escapeRegex": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#ESCAPEREGEX",
                  "value": "La chaîne de caractères avec ses caractères regex échappés."
                },
                "trimStringWithLimit": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#TRIMSTRINGWITHLIMIT",
                  "value": "La chaîne de caractères renseignée si sa longueur est plus petite ou égale à celle de la limite de longueur renseignée ; une version tronquée le cas échéant."
                },
                "spaceOutESLintMessage": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#SPACEOUTESLINTMESSAGE",
                  "value": "La chaîne de caractères espacée, de sorte qu'un messsage de règle ESLint ait un peu de marge avant que le nom de son plugin et le nom de sa règle n'y soient ajoutés."
                },
                "highlightFirstLineOfCode": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#HIGHLIGHTFIRSTLINEOFCODE",
                  "value": "Un objet `SourceLocation` (`loc`) servant de rangée effective pour la première ligne de code du fichier."
                },
                "pathExistsAsAFile": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#PATHEXISTSASAFILE",
                  "value": "`true` si le chemin est un fichier, `false` le cas échéant."
                },
                "pathExistsAsADirectory": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#PATHEXISTSASADIRECTORY",
                  "value": "`true` si le chemin est un dossier, `false` le cas échéant."
                },
                "adaptESLintLineToVSCode": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#ADAPTESLINTLINETOVSCODE",
                  "value": "Le numéro de ligne VS Code adapté."
                },
                "adaptESLintColumnToVSCode": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#ADAPTESLINTCOLUMNTOVSCODE",
                  "value": "Le numéro de colonne VS Code adapté."
                },
                "adaptVSCodeLineColumnToZeroBased": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#ADAPTVSCODELINECOLUMNTOZEROBASED",
                  "value": "Le numéro de ligne ou de colonne VS Code adapté."
                },
                "getVSCodePositionsFromESLintLoc": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#GETVSCODEPOSITIONSFROMESLINTLOC",
                  "value": "Un objet avec les instances `vscode.Position` de début et de fin obtenues pour propriétés."
                },
                "makeVSCodeRangeFromESLintLOC": {
                  "key": "FR#TSDOC#SRC#LIB#RETURNS#UTILS#PUBLIC#MAKEVSCODERANGEFROMESLINTLOC",
                  "value": "L'instance `vscode.Range`."
                }
              }
            }
          },
          "types": {
            "public": {
              "errorTypeError": {
                "key": "FR#TSDOC#SRC#LIB#TYPES#PUBLIC#ERRORTYPEERROR",
                "value": "La forme universelle d'une erreur de `{type: error}` compatible avec cette librairie de gestion d'erreurs."
              },
              "errorTypeWarning": {
                "key": "FR#TSDOC#SRC#LIB#TYPES#PUBLIC#ERRORTYPEWARNING",
                "value": "La forme universelle d'une erreur de `{type: warning}` compatible avec cette librairie de gestion d'erreurs."
              }
            }
          }
        }
      }
    },
    "templateFunctions": {
      "applyLast": {
        "successFalse": {
          "key": "FR#TEMPLATEFUNCTIONS#APPLYLAST#SUCCESSFALSE",
          "value": "À apposer en dernier via  `...successFalse` pour s'assurer que `success: false` apparaisse au sommet de la définition du type de l'objet auquel il appartient, façon `{propertyA, propertyB, ...successFalse}`."
        },
        "successTrue": {
          "key": "FR#TEMPLATEFUNCTIONS#APPLYLAST#SUCCESSTRUE",
          "value": "À apposer en dernier via  `...successTrue` pour s'assurer que `success: true` apparaisse au sommet de la définition du type de l'objet auquel il appartient, façon `{propertyA, propertyB, ...successTrue}`."
        },
        "typeError": {
          "key": "FR#TEMPLATEFUNCTIONS#APPLYLAST#TYPEERROR",
          "value": "À apposer en dernier via  `...typeError` pour s'assurer que `type: error` apparaisse au sommet de la définition du type de l'objet auquel il appartient, façon `{propertyA, propertyB, ...typeError}`."
        },
        "typeWarning": {
          "key": "FR#TEMPLATEFUNCTIONS#APPLYLAST#TYPEWARNING",
          "value": "À apposer en dernier via  `...typeWarning` pour s'assurer que `type: warning` apparaisse au sommet de la définition du type de l'objet auquel il appartient, façon `{propertyA, propertyB, ...typeWarning}`."
        }
      },
      "defMakeSuccessFalseType": {
        "error": {
          "key": "FR#TEMPLATEFUNCTIONS#DEFMAKESUCCESSFALSETYPE#ERROR",
          "value": "Crée un objet `{success: false}` avec une seule erreur dans son array `errors` de `{type: error}` basée sur le `message` qu'elle doit montrer et sur le `status` qu'elle doit avoir."
        },
        "warning": {
          "key": "FR#TEMPLATEFUNCTIONS#DEFMAKESUCCESSFALSETYPE#WARNING",
          "value": "Crée un objet `{success: false}` avec une seule erreur dans son array `errors` de `{type: warning}` basée sur le `message` qu'elle doit montrer et sur le `status` qu'elle doit avoir."
        }
      },
      "defMakeErrorType": {
        "error": {
          "key": "FR#TEMPLATEFUNCTIONS#DEFMAKEERRORTYPE#ERROR",
          "value": "Crée un objet d'erreur de `{type: error}` dont l'erreur est basée sur le `message` qu'elle doit montrer et sur le `status` qu'elle doit avoir."
        },
        "warning": {
          "key": "FR#TEMPLATEFUNCTIONS#DEFMAKEERRORTYPE#WARNING",
          "value": "Crée un objet d'erreur de `{type: warning}` dont l'erreur est basée sur le `message` qu'elle doit montrer et sur le `status` qu'elle doit avoir."
        }
      },
      "defPathExistsAsA": {
        "file": {
          "key": "FR#TEMPLATEFUNCTIONS#DEFPATHEXISTSASA#FILE",
          "value": "Informe de l'existence d'un chemin en tant que fichier."
        },
        "directory": {
          "key": "FR#TEMPLATEFUNCTIONS#DEFPATHEXISTSASA#DIRECTORY",
          "value": "Informe de l'existence d'un chemin en tant que dossier."
        }
      },
      "returnMakeSuccessFalseType": {
        "error": {
          "key": "FR#TEMPLATEFUNCTIONS#RETURNMAKESUCCESSFALSETYPE#ERROR",
          "value": "Un objet `{success: false}` avec une seule erreur dans son array `errors` de `{type: error}`."
        },
        "warning": {
          "key": "FR#TEMPLATEFUNCTIONS#RETURNMAKESUCCESSFALSETYPE#WARNING",
          "value": "Un objet `{success: false}` avec une seule erreur dans son array `errors` de `{type: warning}`."
        }
      },
      "returnMakeErrorType": {
        "error": {
          "key": "FR#TEMPLATEFUNCTIONS#RETURNMAKEERRORTYPE#ERROR",
          "value": "Un objet d'erreur de `{type: error}`."
        },
        "warning": {
          "key": "FR#TEMPLATEFUNCTIONS#RETURNMAKEERRORTYPE#WARNING",
          "value": "Un objet d'erreur de `{type: warning}`."
        }
      },
      "returnPathExistsAsA": {
        "file": {
          "key": "FR#TEMPLATEFUNCTIONS#RETURNPATHEXISTSASA#FILE",
          "value": "`true` si le chemin est un fichier, `false` le cas échéant."
        },
        "directory": {
          "key": "FR#TEMPLATEFUNCTIONS#RETURNPATHEXISTSASA#DIRECTORY",
          "value": "`true` si le chemin est un dossier, `false` le cas échéant."
        }
      },
      "errorType": {
        "error": {
          "key": "FR#TEMPLATEFUNCTIONS#ERRORTYPE#ERROR",
          "value": "La forme universelle d'une erreur de `{type: error}` compatible avec cette librairie de gestion d'erreurs."
        },
        "warning": {
          "key": "FR#TEMPLATEFUNCTIONS#ERRORTYPE#WARNING",
          "value": "La forme universelle d'une erreur de `{type: warning}` compatible avec cette librairie de gestion d'erreurs."
        }
      }
    },
    "composedVariablesExclusives": {
      "words": {
        "error": {
          "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#WORDS#ERROR",
          "value": "erreur"
        },
        "file": {
          "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#WORDS#FILE",
          "value": "fichier"
        },
        "directory": {
          "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#WORDS#DIRECTORY",
          "value": "dossier"
        }
      },
      "phrases": {},
      "_applyLastWith": {
        "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#_APPLYLASTWITH",
        "value": "À apposer en dernier via"
      },
      "toEnsure": {
        "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#TOENSURE",
        "value": "pour s'assurer que"
      },
      "sitsAtTopLike": {
        "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#SITSATTOPLIKE",
        "value": "apparaisse au sommet de la définition du type de l'objet auquel il appartient, façon"
      },
      "singleError": {
        "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#SINGLEERROR",
        "value": "seule erreur dans son array `errors`"
      },
      "errorObject": {
        "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#ERROROBJECT",
        "value": "objet d'erreur"
      },
      "basedOnMessageAndStatus": {
        "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#BASEDONMESSAGEANDSTATUS",
        "value": "basée sur le `message` qu'elle doit montrer et sur le `status` qu'elle doit avoir"
      },
      "concerné": {
        "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#CONCERNÉ",
        "value": "concerné"
      },
      "concernée": {
        "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#CONCERNÉE",
        "value": "concernée"
      },
      "_enAnglais": {
        "key": "FR#COMPOSEDVARIABLESEXCLUSIVES#_ENANGLAIS",
        "value": "En anglais à l'exécution"
      }
    },
    "sharedVariables": {
      "words": {},
      "phrases": {},
      "wordsAndPhrases": {
        "public": {
          "words": {},
          "phrases": {}
        }
      },
      "public": {
        "errors": {
          "messages": {
            "errorNotStandardized": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#MESSAGES#ERRORNOTSTANDARDIZED",
              "value": "The error encountered is not standardized."
            }
          },
          "statuses": {
            "errorNotStandardized": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#STATUSES#ERRORNOTSTANDARDIZED",
              "value": "ERROR_NOT_STANDARDIZED"
            }
          },
          "types": {
            "error": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#TYPES#ERROR",
              "value": "error"
            },
            "warning": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#ERRORS#TYPES#WARNING",
              "value": "warning"
            }
          }
        },
        "defaults": {
          "numberOfErrors": {
            "key": "FR#SHAREDVARIABLES#PUBLIC#DEFAULTS#NUMBEROFERRORS",
            "value": "3"
          }
        },
        "identifiers": {
          "strings": {
            "errorNotStandardizedMessage": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#ERRORNOTSTANDARDIZEDMESSAGE",
              "value": "ERROR_NOT_STANDARDIZED_MESSAGE"
            },
            "errorNotStandardizedStatus": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#STRINGS#ERRORNOTSTANDARDIZEDSTATUS",
              "value": "ERROR_NOT_STANDARDIZED_STATUS"
            }
          },
          "objects": {
            "successFalse": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#SUCCESSFALSE",
              "value": "successFalse"
            },
            "successTrue": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#SUCCESSTRUE",
              "value": "successTrue"
            },
            "typeError": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#TYPEERROR",
              "value": "typeError"
            },
            "typeWarning": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#OBJECTS#TYPEWARNING",
              "value": "typeWarning"
            }
          },
          "functions": {
            "makeSuccessFalseTypeError": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#MAKESUCCESSFALSETYPEERROR",
              "value": "makeSuccessFalseTypeError"
            },
            "makeSuccessFalseTypeWarning": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#MAKESUCCESSFALSETYPEWARNING",
              "value": "makeSuccessFalseTypeWarning"
            },
            "makeErrorTypeError": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#MAKEERRORTYPEERROR",
              "value": "makeErrorTypeError"
            },
            "makeErrorTypeWarning": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#MAKEERRORTYPEWARNING",
              "value": "makeErrorTypeWarning"
            },
            "showVSCodeError": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#SHOWVSCODEERROR",
              "value": "showVSCodeError"
            },
            "treatVSCodeErrors": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#TREATVSCODEERRORS",
              "value": "treatVSCodeErrors"
            },
            "logCLIError": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#LOGCLIERROR",
              "value": "logCLIError"
            },
            "escapeRegex": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#ESCAPEREGEX",
              "value": "escapeRegex"
            },
            "trimStringWithLimit": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#TRIMSTRINGWITHLIMIT",
              "value": "trimStringWithLimit"
            },
            "spaceOutESLintMessage": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#SPACEOUTESLINTMESSAGE",
              "value": "spaceOutESLintMessage"
            },
            "highlightFirstLineOfCode": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#HIGHLIGHTFIRSTLINEOFCODE",
              "value": "highlightFirstLineOfCode"
            },
            "pathExistsAsAFile": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#PATHEXISTSASAFILE",
              "value": "pathExistsAsAFile"
            },
            "pathExistsAsADirectory": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#FUNCTIONS#PATHEXISTSASADIRECTORY",
              "value": "pathExistsAsADirectory"
            }
          },
          "arguments": {
            "message": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#MESSAGE",
              "value": "message"
            },
            "status": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#ARGUMENTS#STATUS",
              "value": "status"
            }
          },
          "properties": {
            "success": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#SUCCESS",
              "value": "success"
            },
            "type": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#TYPE",
              "value": "type"
            },
            "errors": {
              "key": "FR#SHAREDVARIABLES#PUBLIC#IDENTIFIERS#PROPERTIES#ERRORS",
              "value": "errors"
            }
          }
        }
      },
      "notRuntimeVariables": {
        "public": {
          "success_false": {
            "key": "FR#SHAREDVARIABLES#NOTRUNTIMEVARIABLES#PUBLIC#SUCCESS_FALSE",
            "value": "success: false"
          },
          "success_true": {
            "key": "FR#SHAREDVARIABLES#NOTRUNTIMEVARIABLES#PUBLIC#SUCCESS_TRUE",
            "value": "success: true"
          },
          "atHand": {
            "key": "FR#SHAREDVARIABLES#NOTRUNTIMEVARIABLES#PUBLIC#ATHAND",
            "value": "concerné(e)(s)"
          }
        }
      }
    }
  }
})