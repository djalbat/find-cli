"use strict";

import pathRulePromptOperation from "../operation/prompt/pathRule";
import updatePathRulesOperation from "../operation/updatePatRules";
import ignoreOrPermitPathPromptOperation from "../operation/prompt/ignoreOrPermitPath";

import { executeOperations } from "../utilities/operation";
import { stripRootDirectoryFromPath } from "../utilities/path";

export function isFilePathIgnored(filePath, proceed, abort, context) {
  filePath = stripRootDirectoryFromPath(filePath, context); ///

  const path = filePath,  ///
        directory = false;

  prepare();

  isPathIgnored(
    path,
    directory,
    () => {
      cleanUp();

      proceed();
    },
    () => {
      cleanUp();

      abort();
    },
    context
  );

  function prepare() {
    const pathIgnored = null;

    Object.assign(context, {
      pathIgnored
    });
  }

  function cleanUp() {
    const { pathIgnored } = context;

    delete context.pathIgnored;

    if (pathIgnored !== null) {
      const filePathIgnored = pathIgnored;  ///

      Object.assign(context, {
        filePathIgnored
      });
    }
  }
}

export function isDirectoryPathIgnored(directoryPath, proceed, abort, context) {
  directoryPath = stripRootDirectoryFromPath(directoryPath, context);  ///

  const path = directoryPath,  ///
        directory = true;

  prepare();

  isPathIgnored(
    path,
    directory,
    () => {
      cleanUp();

      proceed();
    },
    () => {
      cleanUp();

      abort();
    },
    context
  );

  function prepare() {
    const pathIgnored = null;

    Object.assign(context, {
      pathIgnored
    });
  }

  function cleanUp() {
    const { pathIgnored } = context;

    delete context.pathIgnored;

    if (pathIgnored !== null) {
      const directoryPathIgnored = pathIgnored;  ///

      Object.assign(context, {
        directoryPathIgnored
      });
    }
  }
}

function isPathIgnored(path, directory, proceed, abort, context) {
  const operations = [
          ignoreOrPermitPathPromptOperation,
          pathRulePromptOperation,
          updatePathRulesOperation
        ],
        pathRule = null;

  Object.assign(context, {
    path,
    directory,
    pathRule
  });

  executeOperations(operations, (completed) => {
    delete context.path;
    delete context.directory;
    delete context.pathRule;

    completed ?
      proceed() :
        abort();
  }, context);
}
