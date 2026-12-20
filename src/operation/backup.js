"use strict";

import backupEntries from "../utilities/backup";

import { prepare, cleanUp } from "../operation/find";

export default function backupOperation(proceed, abort, context) {
  const rootDirectoryPaths = prepare(context),
        entryPaths = rootDirectoryPaths;  ///

  backupEntries(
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
