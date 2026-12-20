"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: Object.getOwnPropertyDescriptor(all, name).get
    });
}
_export(exports, {
    get cleanUp () {
        return cleanUp;
    },
    get default () {
        return findOperation;
    },
    get prepare () {
        return prepare;
    }
});
const _find = /*#__PURE__*/ _interop_require_default(require("../utilities/find"));
const _configuration = require("../configuration");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function findOperation(proceed, abort, context) {
    const rootDirectoryPaths = prepare(context), entryPaths = rootDirectoryPaths; ///
    (0, _find.default)(entryPaths, ()=>{
        cleanUp(context);
        proceed();
    }, ()=>{
        cleanUp(context);
        abort();
    }, context);
}
function prepare(context) {
    const rootDirectoryPaths = (0, _configuration.retrieveRootDirectoryPaths)(), ignoredFilePathRules = (0, _configuration.retrieveIgnoredFilePathRules)(), permittedFilePathRules = (0, _configuration.retrievePermittedFilePathRules)(), ignoredDirectoryPathRules = (0, _configuration.retrieveIgnoredDirectoryPathRules)(), permittedDirectoryPathRules = (0, _configuration.retrievePermittedDirectoryPathRules)();
    Object.assign(context, {
        rootDirectoryPaths,
        ignoredFilePathRules,
        permittedFilePathRules,
        ignoredDirectoryPathRules,
        permittedDirectoryPathRules
    });
    return rootDirectoryPaths;
}
function cleanUp(context) {
    delete context.rootDirectoryPaths;
    delete context.ignoredFilePathRules;
    delete context.permittedFilePathRules;
    delete context.ignoredDirectoryPathRules;
    delete context.permittedDirectoryPathRules;
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcGVyYXRpb24vZmluZC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IGZpbmRJbkVudHJpZXMgZnJvbSBcIi4uL3V0aWxpdGllcy9maW5kXCI7XG5cbmltcG9ydCB7IHJldHJpZXZlUm9vdERpcmVjdG9yeVBhdGhzLFxuICAgICAgICAgcmV0cmlldmVJZ25vcmVkRmlsZVBhdGhSdWxlcyxcbiAgICAgICAgIHJldHJpZXZlUGVybWl0dGVkRmlsZVBhdGhSdWxlcyxcbiAgICAgICAgIHJldHJpZXZlSWdub3JlZERpcmVjdG9yeVBhdGhSdWxlcyxcbiAgICAgICAgIHJldHJpZXZlUGVybWl0dGVkRGlyZWN0b3J5UGF0aFJ1bGVzIH0gZnJvbSBcIi4uL2NvbmZpZ3VyYXRpb25cIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gZmluZE9wZXJhdGlvbihwcm9jZWVkLCBhYm9ydCwgY29udGV4dCkge1xuICBjb25zdCByb290RGlyZWN0b3J5UGF0aHMgPSBwcmVwYXJlKGNvbnRleHQpLFxuICAgICAgICBlbnRyeVBhdGhzID0gcm9vdERpcmVjdG9yeVBhdGhzOyAgLy8vXG5cbiAgZmluZEluRW50cmllcyhcbiAgICBlbnRyeVBhdGhzLFxuICAgICgpID0+IHtcbiAgICAgIGNsZWFuVXAoY29udGV4dCk7XG5cbiAgICAgIHByb2NlZWQoKTtcbiAgICB9LFxuICAgICgpID0+IHtcbiAgICAgIGNsZWFuVXAoY29udGV4dCk7XG5cbiAgICAgIGFib3J0KCk7XG4gICAgfSxcbiAgICBjb250ZXh0XG4gICk7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBwcmVwYXJlKGNvbnRleHQpIHtcbiAgY29uc3Qgcm9vdERpcmVjdG9yeVBhdGhzID0gcmV0cmlldmVSb290RGlyZWN0b3J5UGF0aHMoKSxcbiAgICAgICAgaWdub3JlZEZpbGVQYXRoUnVsZXMgPSByZXRyaWV2ZUlnbm9yZWRGaWxlUGF0aFJ1bGVzKCksXG4gICAgICAgIHBlcm1pdHRlZEZpbGVQYXRoUnVsZXMgPSByZXRyaWV2ZVBlcm1pdHRlZEZpbGVQYXRoUnVsZXMoKSxcbiAgICAgICAgaWdub3JlZERpcmVjdG9yeVBhdGhSdWxlcyA9IHJldHJpZXZlSWdub3JlZERpcmVjdG9yeVBhdGhSdWxlcygpLFxuICAgICAgICBwZXJtaXR0ZWREaXJlY3RvcnlQYXRoUnVsZXMgPSByZXRyaWV2ZVBlcm1pdHRlZERpcmVjdG9yeVBhdGhSdWxlcygpO1xuXG4gIE9iamVjdC5hc3NpZ24oY29udGV4dCwge1xuICAgIHJvb3REaXJlY3RvcnlQYXRocyxcbiAgICBpZ25vcmVkRmlsZVBhdGhSdWxlcyxcbiAgICBwZXJtaXR0ZWRGaWxlUGF0aFJ1bGVzLFxuICAgIGlnbm9yZWREaXJlY3RvcnlQYXRoUnVsZXMsXG4gICAgcGVybWl0dGVkRGlyZWN0b3J5UGF0aFJ1bGVzXG4gIH0pO1xuXG4gIHJldHVybiByb290RGlyZWN0b3J5UGF0aHM7XG59XG5cbmV4cG9ydCBmdW5jdGlvbiBjbGVhblVwKGNvbnRleHQpIHtcbiAgZGVsZXRlIGNvbnRleHQucm9vdERpcmVjdG9yeVBhdGhzO1xuICBkZWxldGUgY29udGV4dC5pZ25vcmVkRmlsZVBhdGhSdWxlcztcbiAgZGVsZXRlIGNvbnRleHQucGVybWl0dGVkRmlsZVBhdGhSdWxlcztcbiAgZGVsZXRlIGNvbnRleHQuaWdub3JlZERpcmVjdG9yeVBhdGhSdWxlcztcbiAgZGVsZXRlIGNvbnRleHQucGVybWl0dGVkRGlyZWN0b3J5UGF0aFJ1bGVzO1xufVxuIl0sIm5hbWVzIjpbImNsZWFuVXAiLCJmaW5kT3BlcmF0aW9uIiwicHJlcGFyZSIsInByb2NlZWQiLCJhYm9ydCIsImNvbnRleHQiLCJyb290RGlyZWN0b3J5UGF0aHMiLCJlbnRyeVBhdGhzIiwiZmluZEluRW50cmllcyIsInJldHJpZXZlUm9vdERpcmVjdG9yeVBhdGhzIiwiaWdub3JlZEZpbGVQYXRoUnVsZXMiLCJyZXRyaWV2ZUlnbm9yZWRGaWxlUGF0aFJ1bGVzIiwicGVybWl0dGVkRmlsZVBhdGhSdWxlcyIsInJldHJpZXZlUGVybWl0dGVkRmlsZVBhdGhSdWxlcyIsImlnbm9yZWREaXJlY3RvcnlQYXRoUnVsZXMiLCJyZXRyaWV2ZUlnbm9yZWREaXJlY3RvcnlQYXRoUnVsZXMiLCJwZXJtaXR0ZWREaXJlY3RvcnlQYXRoUnVsZXMiLCJyZXRyaWV2ZVBlcm1pdHRlZERpcmVjdG9yeVBhdGhSdWxlcyIsIk9iamVjdCIsImFzc2lnbiJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7Ozs7Ozs7O1FBZ0RnQkE7ZUFBQUE7O1FBdENoQjtlQUF3QkM7O1FBb0JSQztlQUFBQTs7OzZEQTVCVTsrQkFNMEI7Ozs7OztBQUVyQyxTQUFTRCxjQUFjRSxPQUFPLEVBQUVDLEtBQUssRUFBRUMsT0FBTztJQUMzRCxNQUFNQyxxQkFBcUJKLFFBQVFHLFVBQzdCRSxhQUFhRCxvQkFBcUIsR0FBRztJQUUzQ0UsSUFBQUEsYUFBYSxFQUNYRCxZQUNBO1FBQ0VQLFFBQVFLO1FBRVJGO0lBQ0YsR0FDQTtRQUNFSCxRQUFRSztRQUVSRDtJQUNGLEdBQ0FDO0FBRUo7QUFFTyxTQUFTSCxRQUFRRyxPQUFPO0lBQzdCLE1BQU1DLHFCQUFxQkcsSUFBQUEseUNBQTBCLEtBQy9DQyx1QkFBdUJDLElBQUFBLDJDQUE0QixLQUNuREMseUJBQXlCQyxJQUFBQSw2Q0FBOEIsS0FDdkRDLDRCQUE0QkMsSUFBQUEsZ0RBQWlDLEtBQzdEQyw4QkFBOEJDLElBQUFBLGtEQUFtQztJQUV2RUMsT0FBT0MsTUFBTSxDQUFDZCxTQUFTO1FBQ3JCQztRQUNBSTtRQUNBRTtRQUNBRTtRQUNBRTtJQUNGO0lBRUEsT0FBT1Y7QUFDVDtBQUVPLFNBQVNOLFFBQVFLLE9BQU87SUFDN0IsT0FBT0EsUUFBUUMsa0JBQWtCO0lBQ2pDLE9BQU9ELFFBQVFLLG9CQUFvQjtJQUNuQyxPQUFPTCxRQUFRTyxzQkFBc0I7SUFDckMsT0FBT1AsUUFBUVMseUJBQXlCO0lBQ3hDLE9BQU9ULFFBQVFXLDJCQUEyQjtBQUM1QyJ9