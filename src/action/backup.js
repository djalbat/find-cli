"use strict";

import backupOperation from "../operation/backup";

import { executeOperations } from "../utilities/operation";

export default function backupAction() {
  const operations = [
          backupOperation
        ],
        context = {};

  executeOperations(operations, (completed) => {
    if (!completed) {
      process.exitCode = 1;
    }
  }, context);
}

