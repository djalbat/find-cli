"use strict";

import { fileSystemUtilities, asynchronousUtilities } from "necessary";

import { entryPathsFromEntryNamesAndDirectoryPath } from "../utilities/path";
import { isFilePathIgnored, isDirectoryPathIgnored } from "../isIgnored/synchronous";

const { whilst } = asynchronousUtilities,
      { readDirectory, isEntryDirectory } = fileSystemUtilities;

export default function backupEntries(entryPaths, proceed, abort, context) {
  let completed = true;

  const entryPathsLength = entryPaths.length,
        lastIndex = entryPathsLength - 1;

  whilst((next, done, context, index) => {
    if (index > lastIndex) {
      done();

      return;
    }

    const entryPath = entryPaths[index],
          proceed = next; ///

    backupEntry(entryPath, proceed, () => {
      completed = false;

      done();
    }, context);
  }, done, context);

  function done() {
    completed ?
      proceed() :
        abort();
  }
}

function backupEntry(entryPath, proceed, abort, context) {
  setImmediate(() => {
    const path = entryPath, ///
          directory = isEntryDirectory(path);

    if (directory) {
      const directoryPath = entryPath; ///

      backupDirectory(directoryPath, proceed, abort, context);
    } else {
      const filePath = entryPath;  ///

      backupFile(filePath, proceed, abort, context);
    }
  });
}

function backupFile(filePath, proceed, abort, context) {
  const filePathIgnored = isFilePathIgnored(filePath, context);

  if (filePathIgnored === null) {
    console.error(`The '${filePath}' file path is neither permitted nor ignored.`);

    abort();

    return;
  }

  if (filePathIgnored) {
    proceed();

    return;
  }

  console.log(filePath);

  proceed();
}

function backupDirectory(directoryPath, proceed, abort, context) {
  const directoryPathIgnored = isDirectoryPathIgnored(directoryPath, context);

  if (directoryPathIgnored === null) {
    console.error(`The '${directoryPath}' directory path is neither permitted nor ignored.`);

    abort();

    return;
  }

  if (directoryPathIgnored) {
    proceed();

    return;
  }

  const entryNames = readDirectory(directoryPath),
        entryPaths = entryPathsFromEntryNamesAndDirectoryPath(entryNames, directoryPath);

  backupEntries(entryPaths, proceed, abort, context);
}
