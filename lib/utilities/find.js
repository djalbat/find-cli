"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return findInEntries;
    }
});
const _necessary = require("necessary");
const _find = /*#__PURE__*/ _interop_require_default(require("../find"));
const _log = require("../utilities/log");
const _path = require("../utilities/path");
const _synchronous = require("../isIgnored/synchronous");
const _asynchronous = require("../isIgnored/asynchronous");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
const { whilst } = _necessary.asynchronousUtilities, { readDirectory, isEntryDirectory } = _necessary.fileSystemUtilities;
function findInEntries(entryPaths, proceed, abort, context) {
    let completed = true;
    const entryPathsLength = entryPaths.length, lastIndex = entryPathsLength - 1;
    whilst((next, done, context, index)=>{
        if (index > lastIndex) {
            done();
            return;
        }
        const entryPath = entryPaths[index], proceed = next; ///
        findInEntry(entryPath, proceed, ()=>{
            completed = false;
            done();
        }, context);
    }, done, context);
    function done() {
        completed ? proceed() : abort();
    }
}
function findInEntry(entryPath, proceed, abort, context) {
    setImmediate(()=>{
        const path = entryPath, directory = isEntryDirectory(path);
        if (directory) {
            const directoryPath = entryPath; ///
            findInDirectory(directoryPath, proceed, abort, context);
        } else {
            const filePath = entryPath; ///
            findInFile(filePath, proceed, abort, context);
        }
    });
}
function findInFile(filePath, proceed, abort, context) {
    const filePathIgnored = (0, _synchronous.isFilePathIgnored)(filePath, context);
    if (filePathIgnored !== null) {
        const ignored = filePathIgnored; ///
        processFile(filePath, ignored, proceed, abort, context);
        return;
    }
    (0, _asynchronous.isFilePathIgnored)(filePath, ()=>{
        const { filePathIgnored } = context;
        delete context.filePathIgnored;
        const ignored = filePathIgnored; ///
        processFile(filePath, ignored, proceed, abort, context);
    }, abort, context);
}
function findInDirectory(directoryPath, proceed, abort, context) {
    const directoryPathIgnored = (0, _synchronous.isDirectoryPathIgnored)(directoryPath, context);
    if (directoryPathIgnored !== null) {
        const ignored = directoryPathIgnored; ///
        processDirectory(directoryPath, ignored, proceed, abort, context);
        return;
    }
    (0, _asynchronous.isDirectoryPathIgnored)(directoryPath, ()=>{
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
        message = ignored ? `Ignore ${filePath}` : `Permit ${filePath}`;
        if (format) {
            message = ignored ? (0, _log.red)(message) : (0, _log.green)(message);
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
    (0, _find.default)(filePath, context);
    proceed();
}
function processDirectory(directoryPath, ignored, proceed, abort, context) {
    const directoryPathRootDirectoryPath = (0, _path.isDirectoryPathRootDirectoryPath)(directoryPath, context);
    if (!directoryPathRootDirectoryPath) {
        const { quietly } = context;
        if (!quietly) {
            let message;
            const { format, ruleString } = context;
            message = ignored ? `Ignore ${directoryPath}/` : `Permit ${directoryPath}/`;
            if (format) {
                message = ignored ? (0, _log.red)(message) : (0, _log.green)(message);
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
    const entryNames = readDirectory(directoryPath), entryPaths = (0, _path.entryPathsFromEntryNamesAndDirectoryPath)(entryNames, directoryPath);
    findInEntries(entryPaths, proceed, abort, context);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy91dGlsaXRpZXMvZmluZC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgZmlsZVN5c3RlbVV0aWxpdGllcywgYXN5bmNocm9ub3VzVXRpbGl0aWVzIH0gZnJvbSBcIm5lY2Vzc2FyeVwiO1xuXG5pbXBvcnQgZmluZCBmcm9tIFwiLi4vZmluZFwiO1xuXG5pbXBvcnQgeyByZWQsIGdyZWVuIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9sb2dcIjtcbmltcG9ydCB7IGlzRGlyZWN0b3J5UGF0aFJvb3REaXJlY3RvcnlQYXRoLCBlbnRyeVBhdGhzRnJvbUVudHJ5TmFtZXNBbmREaXJlY3RvcnlQYXRoIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9wYXRoXCI7XG5pbXBvcnQgeyBpc0ZpbGVQYXRoSWdub3JlZCBhcyBzeW5jaHJvbm91c0lzRmlsZVBhdGhJZ25vcmVkLCBpc0RpcmVjdG9yeVBhdGhJZ25vcmVkIGFzIHN5bmNocm9ub3VzSXNEaXJlY3RvcnlQYXRoSWdub3JlZCB9IGZyb20gXCIuLi9pc0lnbm9yZWQvc3luY2hyb25vdXNcIjtcbmltcG9ydCB7IGlzRmlsZVBhdGhJZ25vcmVkIGFzIGFzeW5jaHJvbm91c0lzRmlsZVBhdGhJZ25vcmVkLCBpc0RpcmVjdG9yeVBhdGhJZ25vcmVkIGFzIGFzeW5jaHJvbm91c0lzRGlyZWN0b3J5UGF0aElnbm9yZWQgfSBmcm9tIFwiLi4vaXNJZ25vcmVkL2FzeW5jaHJvbm91c1wiO1xuXG5jb25zdCB7IHdoaWxzdCB9ID0gYXN5bmNocm9ub3VzVXRpbGl0aWVzLFxuICAgICAgeyByZWFkRGlyZWN0b3J5LCBpc0VudHJ5RGlyZWN0b3J5IH0gPSBmaWxlU3lzdGVtVXRpbGl0aWVzO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBmaW5kSW5FbnRyaWVzKGVudHJ5UGF0aHMsIHByb2NlZWQsIGFib3J0LCBjb250ZXh0KSB7XG4gIGxldCBjb21wbGV0ZWQgPSB0cnVlO1xuXG4gIGNvbnN0IGVudHJ5UGF0aHNMZW5ndGggPSBlbnRyeVBhdGhzLmxlbmd0aCxcbiAgICAgICAgbGFzdEluZGV4ID0gZW50cnlQYXRoc0xlbmd0aCAtIDE7XG5cbiAgd2hpbHN0KChuZXh0LCBkb25lLCBjb250ZXh0LCBpbmRleCkgPT4ge1xuICAgIGlmIChpbmRleCA+IGxhc3RJbmRleCkge1xuICAgICAgZG9uZSgpO1xuXG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3QgZW50cnlQYXRoID0gZW50cnlQYXRoc1tpbmRleF0sXG4gICAgICAgICAgcHJvY2VlZCA9IG5leHQ7IC8vL1xuXG4gICAgZmluZEluRW50cnkoZW50cnlQYXRoLCBwcm9jZWVkLCAoKSA9PiB7XG4gICAgICBjb21wbGV0ZWQgPSBmYWxzZTtcblxuICAgICAgZG9uZSgpO1xuICAgIH0sIGNvbnRleHQpO1xuICB9LCBkb25lLCBjb250ZXh0KTtcblxuICBmdW5jdGlvbiBkb25lKCkge1xuICAgIGNvbXBsZXRlZCA/XG4gICAgICBwcm9jZWVkKCkgOlxuICAgICAgICBhYm9ydCgpO1xuICB9XG59XG5cbmZ1bmN0aW9uIGZpbmRJbkVudHJ5KGVudHJ5UGF0aCwgcHJvY2VlZCwgYWJvcnQsIGNvbnRleHQpIHtcbiAgc2V0SW1tZWRpYXRlKCgpID0+IHtcbiAgICBjb25zdCBwYXRoID0gZW50cnlQYXRoLCAvLy9cbiAgICAgICAgICBkaXJlY3RvcnkgPSBpc0VudHJ5RGlyZWN0b3J5KHBhdGgpO1xuXG4gICAgaWYgKGRpcmVjdG9yeSkge1xuICAgICAgY29uc3QgZGlyZWN0b3J5UGF0aCA9IGVudHJ5UGF0aDsgLy8vXG5cbiAgICAgIGZpbmRJbkRpcmVjdG9yeShkaXJlY3RvcnlQYXRoLCBwcm9jZWVkLCBhYm9ydCwgY29udGV4dCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IGZpbGVQYXRoID0gZW50cnlQYXRoOyAgLy8vXG5cbiAgICAgIGZpbmRJbkZpbGUoZmlsZVBhdGgsIHByb2NlZWQsIGFib3J0LCBjb250ZXh0KTtcbiAgICB9XG4gIH0pO1xufVxuXG5mdW5jdGlvbiBmaW5kSW5GaWxlKGZpbGVQYXRoLCBwcm9jZWVkLCBhYm9ydCwgY29udGV4dCkge1xuICBjb25zdCBmaWxlUGF0aElnbm9yZWQgPSBzeW5jaHJvbm91c0lzRmlsZVBhdGhJZ25vcmVkKGZpbGVQYXRoLCBjb250ZXh0KTtcblxuICBpZiAoZmlsZVBhdGhJZ25vcmVkICE9PSBudWxsKSB7XG4gICAgY29uc3QgaWdub3JlZCA9IGZpbGVQYXRoSWdub3JlZDsgIC8vL1xuXG4gICAgcHJvY2Vzc0ZpbGUoZmlsZVBhdGgsIGlnbm9yZWQsIHByb2NlZWQsIGFib3J0LCBjb250ZXh0KTtcblxuICAgIHJldHVybjtcbiAgfVxuXG4gIGFzeW5jaHJvbm91c0lzRmlsZVBhdGhJZ25vcmVkKGZpbGVQYXRoLCAoKSA9PiB7XG4gICAgY29uc3QgeyBmaWxlUGF0aElnbm9yZWQgfSA9IGNvbnRleHQ7XG5cbiAgICBkZWxldGUgY29udGV4dC5maWxlUGF0aElnbm9yZWQ7XG5cbiAgICBjb25zdCBpZ25vcmVkID0gZmlsZVBhdGhJZ25vcmVkOyAgLy8vXG5cbiAgICBwcm9jZXNzRmlsZShmaWxlUGF0aCwgaWdub3JlZCwgcHJvY2VlZCwgYWJvcnQsIGNvbnRleHQpO1xuICB9LCBhYm9ydCwgY29udGV4dCk7XG59XG5cbmZ1bmN0aW9uIGZpbmRJbkRpcmVjdG9yeShkaXJlY3RvcnlQYXRoLCBwcm9jZWVkLCBhYm9ydCwgY29udGV4dCkge1xuICBjb25zdCBkaXJlY3RvcnlQYXRoSWdub3JlZCA9IHN5bmNocm9ub3VzSXNEaXJlY3RvcnlQYXRoSWdub3JlZChkaXJlY3RvcnlQYXRoLCBjb250ZXh0KTtcblxuICBpZiAoZGlyZWN0b3J5UGF0aElnbm9yZWQgIT09IG51bGwpIHtcbiAgICBjb25zdCBpZ25vcmVkID0gZGlyZWN0b3J5UGF0aElnbm9yZWQ7IC8vL1xuXG4gICAgcHJvY2Vzc0RpcmVjdG9yeShkaXJlY3RvcnlQYXRoLCBpZ25vcmVkLCBwcm9jZWVkLCBhYm9ydCwgY29udGV4dCk7XG5cbiAgICByZXR1cm47XG4gIH1cblxuICBhc3luY2hyb25vdXNJc0RpcmVjdG9yeVBhdGhJZ25vcmVkKGRpcmVjdG9yeVBhdGgsICgpID0+IHtcbiAgICBjb25zdCB7IGRpcmVjdG9yeVBhdGhJZ25vcmVkIH0gPSBjb250ZXh0O1xuXG4gICAgZGVsZXRlIGNvbnRleHQuZGlyZWN0b3J5UGF0aElnbm9yZWQ7XG5cbiAgICBjb25zdCBpZ25vcmVkID0gZGlyZWN0b3J5UGF0aElnbm9yZWQ7IC8vL1xuXG4gICAgcHJvY2Vzc0RpcmVjdG9yeShkaXJlY3RvcnlQYXRoLCBpZ25vcmVkLCBwcm9jZWVkLCBhYm9ydCwgY29udGV4dCk7XG4gIH0sIGFib3J0LCBjb250ZXh0KTtcbn1cblxuZnVuY3Rpb24gcHJvY2Vzc0ZpbGUoZmlsZVBhdGgsIGlnbm9yZWQsIHByb2NlZWQsIGFib3J0LCBjb250ZXh0KSB7XG4gIGNvbnN0IHsgcXVpZXRseSB9ID0gY29udGV4dDtcblxuICBpZiAoIXF1aWV0bHkpIHtcbiAgICBsZXQgbWVzc2FnZTtcblxuICAgIGNvbnN0IHsgZm9ybWF0LCBydWxlU3RyaW5nIH0gPSBjb250ZXh0O1xuXG4gICAgbWVzc2FnZSA9IGlnbm9yZWQgP1xuICAgICAgICAgICAgICAgIGBJZ25vcmUgJHtmaWxlUGF0aH1gOlxuICAgICAgICAgICAgICAgICAgYFBlcm1pdCAke2ZpbGVQYXRofWA7XG5cbiAgICBpZiAoZm9ybWF0KSB7XG4gICAgICBtZXNzYWdlID0gaWdub3JlZCA/XG4gICAgICAgICAgICAgICAgICByZWQobWVzc2FnZSkgOlxuICAgICAgICAgICAgICAgICAgICBncmVlbihtZXNzYWdlKTtcbiAgICB9XG5cbiAgICBtZXNzYWdlID0gYCR7bWVzc2FnZX0gJHtydWxlU3RyaW5nfWA7XG5cbiAgICBjb25zb2xlLmxvZyhtZXNzYWdlKTtcbiAgfVxuXG4gIGlmIChpZ25vcmVkKSB7XG4gICAgcHJvY2VlZCgpO1xuXG4gICAgcmV0dXJuO1xuICB9XG5cbiAgbGV0IHsgZmlsZXNUb3RhbCB9ID0gY29udGV4dDtcblxuICBmaWxlc1RvdGFsKys7XG5cbiAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgZmlsZXNUb3RhbFxuICB9KTtcblxuICBjb25zdCB7IGRyeVJ1biB9ID0gY29udGV4dDtcblxuICBpZiAoZHJ5UnVuKSB7XG4gICAgcHJvY2VlZCgpO1xuXG4gICAgcmV0dXJuO1xuICB9XG5cbiAgZmluZChmaWxlUGF0aCwgY29udGV4dCk7XG5cbiAgcHJvY2VlZCgpO1xufVxuXG5mdW5jdGlvbiBwcm9jZXNzRGlyZWN0b3J5KGRpcmVjdG9yeVBhdGgsIGlnbm9yZWQsIHByb2NlZWQsIGFib3J0LCBjb250ZXh0KSB7XG4gIGNvbnN0IGRpcmVjdG9yeVBhdGhSb290RGlyZWN0b3J5UGF0aCA9IGlzRGlyZWN0b3J5UGF0aFJvb3REaXJlY3RvcnlQYXRoKGRpcmVjdG9yeVBhdGgsIGNvbnRleHQpO1xuXG4gIGlmICghZGlyZWN0b3J5UGF0aFJvb3REaXJlY3RvcnlQYXRoKSB7XG4gICAgY29uc3QgeyBxdWlldGx5IH0gPSBjb250ZXh0O1xuXG4gICAgaWYgKCFxdWlldGx5KSB7XG4gICAgICBsZXQgbWVzc2FnZTtcblxuICAgICAgY29uc3QgeyBmb3JtYXQsIHJ1bGVTdHJpbmcgfSA9IGNvbnRleHQ7XG5cbiAgICAgIG1lc3NhZ2UgPSBpZ25vcmVkID9cbiAgICAgICAgICAgICAgICAgIGBJZ25vcmUgJHtkaXJlY3RvcnlQYXRofS9gIDpcbiAgICAgICAgICAgICAgICAgICAgYFBlcm1pdCAke2RpcmVjdG9yeVBhdGh9L2A7XG5cbiAgICAgIGlmIChmb3JtYXQpIHtcbiAgICAgICAgbWVzc2FnZSA9IGlnbm9yZWQgP1xuICAgICAgICAgICAgICAgICAgICByZWQobWVzc2FnZSkgOlxuICAgICAgICAgICAgICAgICAgICAgIGdyZWVuKG1lc3NhZ2UpO1xuICAgICAgfVxuXG4gICAgICBtZXNzYWdlID0gYCR7bWVzc2FnZX0gJHtydWxlU3RyaW5nfWA7XG5cbiAgICAgIGNvbnNvbGUubG9nKG1lc3NhZ2UpO1xuICAgIH1cbiAgfVxuXG4gIGlmIChpZ25vcmVkKSB7XG4gICAgcHJvY2VlZCgpO1xuXG4gICAgcmV0dXJuO1xuICB9XG5cbiAgbGV0IHsgZGlyZWN0b3JpZXNUb3RhbCB9ID0gY29udGV4dDtcblxuICBkaXJlY3Rvcmllc1RvdGFsKys7XG5cbiAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgZGlyZWN0b3JpZXNUb3RhbFxuICB9KTtcblxuICBjb25zdCBlbnRyeU5hbWVzID0gcmVhZERpcmVjdG9yeShkaXJlY3RvcnlQYXRoKSxcbiAgICAgICAgZW50cnlQYXRocyA9IGVudHJ5UGF0aHNGcm9tRW50cnlOYW1lc0FuZERpcmVjdG9yeVBhdGgoZW50cnlOYW1lcywgZGlyZWN0b3J5UGF0aCk7XG5cbiAgZmluZEluRW50cmllcyhlbnRyeVBhdGhzLCBwcm9jZWVkLCBhYm9ydCwgY29udGV4dCk7XG59XG4iXSwibmFtZXMiOlsiZmluZEluRW50cmllcyIsIndoaWxzdCIsImFzeW5jaHJvbm91c1V0aWxpdGllcyIsInJlYWREaXJlY3RvcnkiLCJpc0VudHJ5RGlyZWN0b3J5IiwiZmlsZVN5c3RlbVV0aWxpdGllcyIsImVudHJ5UGF0aHMiLCJwcm9jZWVkIiwiYWJvcnQiLCJjb250ZXh0IiwiY29tcGxldGVkIiwiZW50cnlQYXRoc0xlbmd0aCIsImxlbmd0aCIsImxhc3RJbmRleCIsIm5leHQiLCJkb25lIiwiaW5kZXgiLCJlbnRyeVBhdGgiLCJmaW5kSW5FbnRyeSIsInNldEltbWVkaWF0ZSIsInBhdGgiLCJkaXJlY3RvcnkiLCJkaXJlY3RvcnlQYXRoIiwiZmluZEluRGlyZWN0b3J5IiwiZmlsZVBhdGgiLCJmaW5kSW5GaWxlIiwiZmlsZVBhdGhJZ25vcmVkIiwic3luY2hyb25vdXNJc0ZpbGVQYXRoSWdub3JlZCIsImlnbm9yZWQiLCJwcm9jZXNzRmlsZSIsImFzeW5jaHJvbm91c0lzRmlsZVBhdGhJZ25vcmVkIiwiZGlyZWN0b3J5UGF0aElnbm9yZWQiLCJzeW5jaHJvbm91c0lzRGlyZWN0b3J5UGF0aElnbm9yZWQiLCJwcm9jZXNzRGlyZWN0b3J5IiwiYXN5bmNocm9ub3VzSXNEaXJlY3RvcnlQYXRoSWdub3JlZCIsInF1aWV0bHkiLCJtZXNzYWdlIiwiZm9ybWF0IiwicnVsZVN0cmluZyIsInJlZCIsImdyZWVuIiwiY29uc29sZSIsImxvZyIsImZpbGVzVG90YWwiLCJPYmplY3QiLCJhc3NpZ24iLCJkcnlSdW4iLCJmaW5kIiwiZGlyZWN0b3J5UGF0aFJvb3REaXJlY3RvcnlQYXRoIiwiaXNEaXJlY3RvcnlQYXRoUm9vdERpcmVjdG9yeVBhdGgiLCJkaXJlY3Rvcmllc1RvdGFsIiwiZW50cnlOYW1lcyIsImVudHJ5UGF0aHNGcm9tRW50cnlOYW1lc0FuZERpcmVjdG9yeVBhdGgiXSwibWFwcGluZ3MiOiJBQUFBOzs7OytCQWNBOzs7ZUFBd0JBOzs7MkJBWm1DOzZEQUUxQztxQkFFVTtzQkFDZ0U7NkJBQ29DOzhCQUNFOzs7Ozs7QUFFakksTUFBTSxFQUFFQyxNQUFNLEVBQUUsR0FBR0MsZ0NBQXFCLEVBQ2xDLEVBQUVDLGFBQWEsRUFBRUMsZ0JBQWdCLEVBQUUsR0FBR0MsOEJBQW1CO0FBRWhELFNBQVNMLGNBQWNNLFVBQVUsRUFBRUMsT0FBTyxFQUFFQyxLQUFLLEVBQUVDLE9BQU87SUFDdkUsSUFBSUMsWUFBWTtJQUVoQixNQUFNQyxtQkFBbUJMLFdBQVdNLE1BQU0sRUFDcENDLFlBQVlGLG1CQUFtQjtJQUVyQ1YsT0FBTyxDQUFDYSxNQUFNQyxNQUFNTixTQUFTTztRQUMzQixJQUFJQSxRQUFRSCxXQUFXO1lBQ3JCRTtZQUVBO1FBQ0Y7UUFFQSxNQUFNRSxZQUFZWCxVQUFVLENBQUNVLE1BQU0sRUFDN0JULFVBQVVPLE1BQU0sR0FBRztRQUV6QkksWUFBWUQsV0FBV1YsU0FBUztZQUM5QkcsWUFBWTtZQUVaSztRQUNGLEdBQUdOO0lBQ0wsR0FBR00sTUFBTU47SUFFVCxTQUFTTTtRQUNQTCxZQUNFSCxZQUNFQztJQUNOO0FBQ0Y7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