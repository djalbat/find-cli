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
    get isDirectoryPathIgnored () {
        return isDirectoryPathIgnored;
    },
    get isFilePathIgnored () {
        return isFilePathIgnored;
    }
});
const _pathRule = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/pathRule"));
const _updatePatRules = /*#__PURE__*/ _interop_require_default(require("../operation/updatePatRules"));
const _ignoreOrPermitPath = /*#__PURE__*/ _interop_require_default(require("../operation/prompt/ignoreOrPermitPath"));
const _operation = require("../utilities/operation");
const _path = require("../utilities/path");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function isFilePathIgnored(filePath, proceed, abort, context) {
    filePath = (0, _path.stripRootDirectoryFromPath)(filePath, context); ///
    const path = filePath, directory = false;
    prepare();
    isPathIgnored(path, directory, ()=>{
        cleanUp();
        proceed();
    }, ()=>{
        cleanUp();
        abort();
    }, context);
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
            const filePathIgnored = pathIgnored; ///
            Object.assign(context, {
                filePathIgnored
            });
        }
    }
}
function isDirectoryPathIgnored(directoryPath, proceed, abort, context) {
    directoryPath = (0, _path.stripRootDirectoryFromPath)(directoryPath, context); ///
    const path = directoryPath, directory = true;
    prepare();
    isPathIgnored(path, directory, ()=>{
        cleanUp();
        proceed();
    }, ()=>{
        cleanUp();
        abort();
    }, context);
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
            const directoryPathIgnored = pathIgnored; ///
            Object.assign(context, {
                directoryPathIgnored
            });
        }
    }
}
function isPathIgnored(path, directory, proceed, abort, context) {
    const operations = [
        _ignoreOrPermitPath.default,
        _pathRule.default,
        _updatePatRules.default
    ], pathRule = null;
    Object.assign(context, {
        path,
        directory,
        pathRule
    });
    (0, _operation.executeOperations)(operations, (completed)=>{
        delete context.path;
        delete context.directory;
        delete context.pathRule;
        completed ? proceed() : abort();
    }, context);
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9pc0lnbm9yZWQvYXN5bmNocm9ub3VzLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgcGF0aFJ1bGVQcm9tcHRPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi9wcm9tcHQvcGF0aFJ1bGVcIjtcbmltcG9ydCB1cGRhdGVQYXRoUnVsZXNPcGVyYXRpb24gZnJvbSBcIi4uL29wZXJhdGlvbi91cGRhdGVQYXRSdWxlc1wiO1xuaW1wb3J0IGlnbm9yZU9yUGVybWl0UGF0aFByb21wdE9wZXJhdGlvbiBmcm9tIFwiLi4vb3BlcmF0aW9uL3Byb21wdC9pZ25vcmVPclBlcm1pdFBhdGhcIjtcblxuaW1wb3J0IHsgZXhlY3V0ZU9wZXJhdGlvbnMgfSBmcm9tIFwiLi4vdXRpbGl0aWVzL29wZXJhdGlvblwiO1xuaW1wb3J0IHsgc3RyaXBSb290RGlyZWN0b3J5RnJvbVBhdGggfSBmcm9tIFwiLi4vdXRpbGl0aWVzL3BhdGhcIjtcblxuZXhwb3J0IGZ1bmN0aW9uIGlzRmlsZVBhdGhJZ25vcmVkKGZpbGVQYXRoLCBwcm9jZWVkLCBhYm9ydCwgY29udGV4dCkge1xuICBmaWxlUGF0aCA9IHN0cmlwUm9vdERpcmVjdG9yeUZyb21QYXRoKGZpbGVQYXRoLCBjb250ZXh0KTsgLy8vXG5cbiAgY29uc3QgcGF0aCA9IGZpbGVQYXRoLCAgLy8vXG4gICAgICAgIGRpcmVjdG9yeSA9IGZhbHNlO1xuXG4gIHByZXBhcmUoKTtcblxuICBpc1BhdGhJZ25vcmVkKFxuICAgIHBhdGgsXG4gICAgZGlyZWN0b3J5LFxuICAgICgpID0+IHtcbiAgICAgIGNsZWFuVXAoKTtcblxuICAgICAgcHJvY2VlZCgpO1xuICAgIH0sXG4gICAgKCkgPT4ge1xuICAgICAgY2xlYW5VcCgpO1xuXG4gICAgICBhYm9ydCgpO1xuICAgIH0sXG4gICAgY29udGV4dFxuICApO1xuXG4gIGZ1bmN0aW9uIHByZXBhcmUoKSB7XG4gICAgY29uc3QgcGF0aElnbm9yZWQgPSBudWxsO1xuXG4gICAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgICBwYXRoSWdub3JlZFxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gY2xlYW5VcCgpIHtcbiAgICBjb25zdCB7IHBhdGhJZ25vcmVkIH0gPSBjb250ZXh0O1xuXG4gICAgZGVsZXRlIGNvbnRleHQucGF0aElnbm9yZWQ7XG5cbiAgICBpZiAocGF0aElnbm9yZWQgIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IGZpbGVQYXRoSWdub3JlZCA9IHBhdGhJZ25vcmVkOyAgLy8vXG5cbiAgICAgIE9iamVjdC5hc3NpZ24oY29udGV4dCwge1xuICAgICAgICBmaWxlUGF0aElnbm9yZWRcbiAgICAgIH0pO1xuICAgIH1cbiAgfVxufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNEaXJlY3RvcnlQYXRoSWdub3JlZChkaXJlY3RvcnlQYXRoLCBwcm9jZWVkLCBhYm9ydCwgY29udGV4dCkge1xuICBkaXJlY3RvcnlQYXRoID0gc3RyaXBSb290RGlyZWN0b3J5RnJvbVBhdGgoZGlyZWN0b3J5UGF0aCwgY29udGV4dCk7ICAvLy9cblxuICBjb25zdCBwYXRoID0gZGlyZWN0b3J5UGF0aCwgIC8vL1xuICAgICAgICBkaXJlY3RvcnkgPSB0cnVlO1xuXG4gIHByZXBhcmUoKTtcblxuICBpc1BhdGhJZ25vcmVkKFxuICAgIHBhdGgsXG4gICAgZGlyZWN0b3J5LFxuICAgICgpID0+IHtcbiAgICAgIGNsZWFuVXAoKTtcblxuICAgICAgcHJvY2VlZCgpO1xuICAgIH0sXG4gICAgKCkgPT4ge1xuICAgICAgY2xlYW5VcCgpO1xuXG4gICAgICBhYm9ydCgpO1xuICAgIH0sXG4gICAgY29udGV4dFxuICApO1xuXG4gIGZ1bmN0aW9uIHByZXBhcmUoKSB7XG4gICAgY29uc3QgcGF0aElnbm9yZWQgPSBudWxsO1xuXG4gICAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgICBwYXRoSWdub3JlZFxuICAgIH0pO1xuICB9XG5cbiAgZnVuY3Rpb24gY2xlYW5VcCgpIHtcbiAgICBjb25zdCB7IHBhdGhJZ25vcmVkIH0gPSBjb250ZXh0O1xuXG4gICAgZGVsZXRlIGNvbnRleHQucGF0aElnbm9yZWQ7XG5cbiAgICBpZiAocGF0aElnbm9yZWQgIT09IG51bGwpIHtcbiAgICAgIGNvbnN0IGRpcmVjdG9yeVBhdGhJZ25vcmVkID0gcGF0aElnbm9yZWQ7ICAvLy9cblxuICAgICAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgICAgIGRpcmVjdG9yeVBhdGhJZ25vcmVkXG4gICAgICB9KTtcbiAgICB9XG4gIH1cbn1cblxuZnVuY3Rpb24gaXNQYXRoSWdub3JlZChwYXRoLCBkaXJlY3RvcnksIHByb2NlZWQsIGFib3J0LCBjb250ZXh0KSB7XG4gIGNvbnN0IG9wZXJhdGlvbnMgPSBbXG4gICAgICAgICAgaWdub3JlT3JQZXJtaXRQYXRoUHJvbXB0T3BlcmF0aW9uLFxuICAgICAgICAgIHBhdGhSdWxlUHJvbXB0T3BlcmF0aW9uLFxuICAgICAgICAgIHVwZGF0ZVBhdGhSdWxlc09wZXJhdGlvblxuICAgICAgICBdLFxuICAgICAgICBwYXRoUnVsZSA9IG51bGw7XG5cbiAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgcGF0aCxcbiAgICBkaXJlY3RvcnksXG4gICAgcGF0aFJ1bGVcbiAgfSk7XG5cbiAgZXhlY3V0ZU9wZXJhdGlvbnMob3BlcmF0aW9ucywgKGNvbXBsZXRlZCkgPT4ge1xuICAgIGRlbGV0ZSBjb250ZXh0LnBhdGg7XG4gICAgZGVsZXRlIGNvbnRleHQuZGlyZWN0b3J5O1xuICAgIGRlbGV0ZSBjb250ZXh0LnBhdGhSdWxlO1xuXG4gICAgY29tcGxldGVkID9cbiAgICAgIHByb2NlZWQoKSA6XG4gICAgICAgIGFib3J0KCk7XG4gIH0sIGNvbnRleHQpO1xufVxuIl0sIm5hbWVzIjpbImlzRGlyZWN0b3J5UGF0aElnbm9yZWQiLCJpc0ZpbGVQYXRoSWdub3JlZCIsImZpbGVQYXRoIiwicHJvY2VlZCIsImFib3J0IiwiY29udGV4dCIsInN0cmlwUm9vdERpcmVjdG9yeUZyb21QYXRoIiwicGF0aCIsImRpcmVjdG9yeSIsInByZXBhcmUiLCJpc1BhdGhJZ25vcmVkIiwiY2xlYW5VcCIsInBhdGhJZ25vcmVkIiwiT2JqZWN0IiwiYXNzaWduIiwiZmlsZVBhdGhJZ25vcmVkIiwiZGlyZWN0b3J5UGF0aCIsImRpcmVjdG9yeVBhdGhJZ25vcmVkIiwib3BlcmF0aW9ucyIsImlnbm9yZU9yUGVybWl0UGF0aFByb21wdE9wZXJhdGlvbiIsInBhdGhSdWxlUHJvbXB0T3BlcmF0aW9uIiwidXBkYXRlUGF0aFJ1bGVzT3BlcmF0aW9uIiwicGF0aFJ1bGUiLCJleGVjdXRlT3BlcmF0aW9ucyIsImNvbXBsZXRlZCJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7Ozs7Ozs7O1FBd0RnQkE7ZUFBQUE7O1FBL0NBQztlQUFBQTs7O2lFQVBvQjt1RUFDQzsyRUFDUzsyQkFFWjtzQkFDUzs7Ozs7O0FBRXBDLFNBQVNBLGtCQUFrQkMsUUFBUSxFQUFFQyxPQUFPLEVBQUVDLEtBQUssRUFBRUMsT0FBTztJQUNqRUgsV0FBV0ksSUFBQUEsZ0NBQTBCLEVBQUNKLFVBQVVHLFVBQVUsR0FBRztJQUU3RCxNQUFNRSxPQUFPTCxVQUNQTSxZQUFZO0lBRWxCQztJQUVBQyxjQUNFSCxNQUNBQyxXQUNBO1FBQ0VHO1FBRUFSO0lBQ0YsR0FDQTtRQUNFUTtRQUVBUDtJQUNGLEdBQ0FDO0lBR0YsU0FBU0k7UUFDUCxNQUFNRyxjQUFjO1FBRXBCQyxPQUFPQyxNQUFNLENBQUNULFNBQVM7WUFDckJPO1FBQ0Y7SUFDRjtJQUVBLFNBQVNEO1FBQ1AsTUFBTSxFQUFFQyxXQUFXLEVBQUUsR0FBR1A7UUFFeEIsT0FBT0EsUUFBUU8sV0FBVztRQUUxQixJQUFJQSxnQkFBZ0IsTUFBTTtZQUN4QixNQUFNRyxrQkFBa0JILGFBQWMsR0FBRztZQUV6Q0MsT0FBT0MsTUFBTSxDQUFDVCxTQUFTO2dCQUNyQlU7WUFDRjtRQUNGO0lBQ0Y7QUFDRjtBQUVPLFNBQVNmLHVCQUF1QmdCLGFBQWEsRUFBRWIsT0FBTyxFQUFFQyxLQUFLLEVBQUVDLE9BQU87SUFDM0VXLGdCQUFnQlYsSUFBQUEsZ0NBQTBCLEVBQUNVLGVBQWVYLFVBQVcsR0FBRztJQUV4RSxNQUFNRSxPQUFPUyxlQUNQUixZQUFZO0lBRWxCQztJQUVBQyxjQUNFSCxNQUNBQyxXQUNBO1FBQ0VHO1FBRUFSO0lBQ0YsR0FDQTtRQUNFUTtRQUVBUDtJQUNGLEdBQ0FDO0lBR0YsU0FBU0k7UUFDUCxNQUFNRyxjQUFjO1FBRXBCQyxPQUFPQyxNQUFNLENBQUNULFNBQVM7WUFDckJPO1FBQ0Y7SUFDRjtJQUVBLFNBQVNEO1FBQ1AsTUFBTSxFQUFFQyxXQUFXLEVBQUUsR0FBR1A7UUFFeEIsT0FBT0EsUUFBUU8sV0FBVztRQUUxQixJQUFJQSxnQkFBZ0IsTUFBTTtZQUN4QixNQUFNSyx1QkFBdUJMLGFBQWMsR0FBRztZQUU5Q0MsT0FBT0MsTUFBTSxDQUFDVCxTQUFTO2dCQUNyQlk7WUFDRjtRQUNGO0lBQ0Y7QUFDRjtBQUVBLFNBQVNQLGNBQWNILElBQUksRUFBRUMsU0FBUyxFQUFFTCxPQUFPLEVBQUVDLEtBQUssRUFBRUMsT0FBTztJQUM3RCxNQUFNYSxhQUFhO1FBQ1hDLDJCQUFpQztRQUNqQ0MsaUJBQXVCO1FBQ3ZCQyx1QkFBd0I7S0FDekIsRUFDREMsV0FBVztJQUVqQlQsT0FBT0MsTUFBTSxDQUFDVCxTQUFTO1FBQ3JCRTtRQUNBQztRQUNBYztJQUNGO0lBRUFDLElBQUFBLDRCQUFpQixFQUFDTCxZQUFZLENBQUNNO1FBQzdCLE9BQU9uQixRQUFRRSxJQUFJO1FBQ25CLE9BQU9GLFFBQVFHLFNBQVM7UUFDeEIsT0FBT0gsUUFBUWlCLFFBQVE7UUFFdkJFLFlBQ0VyQixZQUNFQztJQUNOLEdBQUdDO0FBQ0wifQ==