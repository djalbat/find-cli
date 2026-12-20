"use strict";

import findInEntries from "../utilities/find";

import { retrieveRootDirectoryPaths,
         retrieveIgnoredFilePathRules,
         retrievePermittedFilePathRules,
         retrieveIgnoredDirectoryPathRules,
         retrievePermittedDirectoryPathRules } from "../configuration";

export default function findOperation(proceed, abort, context) {
  const rootDirectoryPaths = prepare(context),
        entryPaths = rootDirectoryPaths;  ///

  findInEntries(
    entryPaths,
    () => {
      cleanUp(context);

      proceed();
    },
    () => {
      cleanUp(context);

      abort();
    },
    context
  );
}

export function prepare(context) {
  const rootDirectoryPaths = retrieveRootDirectoryPaths(),
        ignoredFilePathRules = retrieveIgnoredFilePathRules(),
        permittedFilePathRules = retrievePermittedFilePathRules(),
        ignoredDirectoryPathRules = retrieveIgnoredDirectoryPathRules(),
        permittedDirectoryPathRules = retrievePermittedDirectoryPathRules();

  Object.assign(context, {
    rootDirectoryPaths,
    ignoredFilePathRules,
    permittedFilePathRules,
    ignoredDirectoryPathRules,
    permittedDirectoryPathRules
  });

  return rootDirectoryPaths;
}

export function cleanUp(context) {
  delete context.rootDirectoryPaths;
  delete context.ignoredFilePathRules;
  delete context.permittedFilePathRules;
  delete context.ignoredDirectoryPathRules;
  delete context.permittedDirectoryPathRules;
}
