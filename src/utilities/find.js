"use strict";

import { fileSystemUtilities, asynchronousUtilities } from "necessary";

import find from "../find";

import { red, green } from "../utilities/log";
import { isDirectoryPathRootDirectoryPath, entryPathsFromEntryNamesAndDirectoryPath } from "../utilities/path";
import { isFilePathIgnored as synchronousIsFilePathIgnored, isDirectoryPathIgnored as synchronousIsDirectoryPathIgnored } from "../isIgnored/synchronous";
import { isFilePathIgnored as asynchronousIsFilePathIgnored, isDirectoryPathIgnored as asynchronousIsDirectoryPathIgnored } from "../isIgnored/asynchronous";

const { whilst } = asynchronousUtilities,
      { readDirectory, isEntryDirectory } = fileSystemUtilities;

export default function findInEntries(entryPaths, proceed, abort, context) {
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

    findInEntry(entryPath, proceed, () => {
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

function findInEntry(entryPath, proceed, abort, context) {
  setImmediate(() => {
    const path = entryPath, ///
          directory = isEntryDirectory(path);

    if (directory) {
      const directoryPath = entryPath; ///

      findInDirectory(directoryPath, proceed, abort, context);
    } else {
      const filePath = entryPath;  ///

      findInFile(filePath, proceed, abort, context);
    }
  });
}

function findInFile(filePath, proceed, abort, context) {
  const filePathIgnored = synchronousIsFilePathIgnored(filePath, context);

  if (filePathIgnored !== null) {
    const ignored = filePathIgnored;  ///

    processFile(filePath, ignored, proceed, abort, context);

    return;
  }

  asynchronousIsFilePathIgnored(filePath, () => {
    const { filePathIgnored } = context;

    delete context.filePathIgnored;

    const ignored = filePathIgnored;  ///

    processFile(filePath, ignored, proceed, abort, context);
  }, abort, context);
}

function findInDirectory(directoryPath, proceed, abort, context) {
  const directoryPathIgnored = synchronousIsDirectoryPathIgnored(directoryPath, context);

  if (directoryPathIgnored !== null) {
    const ignored = directoryPathIgnored; ///

    processDirectory(directoryPath, ignored, proceed, abort, context);

    return;
  }

  asynchronousIsDirectoryPathIgnored(directoryPath, () => {
    const { directoryPathIgnored } = context;

    delete context.directoryPathIgnored;

    const ignored = directoryPathIgnored; ///

    processDirectory(directoryPath, ignored, proceed, abort, context);
  }, abort, context);
}

function processFile(filePath, ignored, proceed, abort, context) {
  const { quietly } = context;

  if (!quietly) {
    let message;

    const { format, ruleString } = context;

    message = ignored ?
                `Ignore ${filePath}`:
                  `Permit ${filePath}`;

    if (format) {
      message = ignored ?
                  red(message) :
                    green(message);
    }

    message = `${message} ${ruleString}`;

    console.log(message);
  }

  if (ignored) {
    proceed();

    return;
  }

  let { filesTotal } = context;

  filesTotal++;

  Object.assign(context, {
    filesTotal
  });

  const { dryRun } = context;

  if (dryRun) {
    proceed();

    return;
  }

  find(filePath, context);

  proceed();
}

function processDirectory(directoryPath, ignored, proceed, abort, context) {
  const directoryPathRootDirectoryPath = isDirectoryPathRootDirectoryPath(directoryPath, context);

  if (!directoryPathRootDirectoryPath) {
    const { quietly } = context;

    if (!quietly) {
      let message;

      const { format, ruleString } = context;

      message = ignored ?
                  `Ignore ${directoryPath}/` :
                    `Permit ${directoryPath}/`;

      if (format) {
        message = ignored ?
                    red(message) :
                      green(message);
      }

      message = `${message} ${ruleString}`;

      console.log(message);
    }
  }

  if (ignored) {
    proceed();

    return;
  }

  let { directoriesTotal } = context;

  directoriesTotal++;

  Object.assign(context, {
    directoriesTotal
  });

  const entryNames = readDirectory(directoryPath),
        entryPaths = entryPathsFromEntryNamesAndDirectoryPath(entryNames, directoryPath);

  findInEntries(entryPaths, proceed, abort, context);
}
