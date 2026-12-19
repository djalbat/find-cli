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
const _constants = require("../constants");
const _string = require("../utilities/string");
const _path = require("../utilities/path");
function isFilePathIgnored(filePath, context) {
    let filePathIgnored = null;
    filePath = (0, _path.stripRootDirectoryFromPath)(filePath, context); ///
    const { ignoredFilePathRules, permittedFilePathRules } = context, string = filePath; ///
    ignoredFilePathRules.some((ignoredFilePathRule)=>{
        const matches = ignoredFilePathRule.match(string);
        if (matches) {
            const rule = ignoredFilePathRule, ruleString = rule.asString();
            Object.assign(context, {
                ruleString
            });
            filePathIgnored = true;
            return true;
        }
    });
    permittedFilePathRules.some((permittedFilePathRule)=>{
        const matches = permittedFilePathRule.match(string);
        if (matches) {
            const rule = permittedFilePathRule, ruleString = rule.asString();
            Object.assign(context, {
                ruleString
            });
            filePathIgnored = false;
            return true;
        }
    });
    return filePathIgnored;
}
function isDirectoryPathIgnored(directoryPath, context) {
    let directoryPathIgnored = null;
    directoryPath = (0, _path.stripRootDirectoryFromPath)(directoryPath, context); ///
    if (directoryPath === _constants.EMPTY_STRING) {
        directoryPathIgnored = false;
    } else {
        const { ignoredDirectoryPathRules, permittedDirectoryPathRules } = context, string = (0, _string.addTrailingForwardSlash)(directoryPath); ///
        ignoredDirectoryPathRules.some((ignoredDirectoryPathRule)=>{
            const matches = ignoredDirectoryPathRule.match(string);
            if (matches) {
                const rule = ignoredDirectoryPathRule, ruleString = rule.asString();
                Object.assign(context, {
                    ruleString
                });
                directoryPathIgnored = true;
                return true;
            }
        });
        permittedDirectoryPathRules.some((permittedDirectoryPathRule)=>{
            const matches = permittedDirectoryPathRule.match(string);
            if (matches) {
                const rule = permittedDirectoryPathRule, ruleString = rule.asString();
                Object.assign(context, {
                    ruleString
                });
                directoryPathIgnored = false;
                return true;
            }
        });
    }
    return directoryPathIgnored;
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9pc0lnbm9yZWQvc3luY2hyb25vdXMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiXCJ1c2Ugc3RyaWN0XCI7XG5cbmltcG9ydCB7IEVNUFRZX1NUUklORyB9IGZyb20gXCIuLi9jb25zdGFudHNcIjtcbmltcG9ydCB7IGFkZFRyYWlsaW5nRm9yd2FyZFNsYXNoIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9zdHJpbmdcIjtcbmltcG9ydCB7IHN0cmlwUm9vdERpcmVjdG9yeUZyb21QYXRoIH0gZnJvbSBcIi4uL3V0aWxpdGllcy9wYXRoXCI7XG5cbmV4cG9ydCBmdW5jdGlvbiBpc0ZpbGVQYXRoSWdub3JlZChmaWxlUGF0aCwgY29udGV4dCkge1xuICBsZXQgZmlsZVBhdGhJZ25vcmVkID0gbnVsbDtcblxuICBmaWxlUGF0aCA9IHN0cmlwUm9vdERpcmVjdG9yeUZyb21QYXRoKGZpbGVQYXRoLCBjb250ZXh0KTsgIC8vL1xuXG4gIGNvbnN0IHsgaWdub3JlZEZpbGVQYXRoUnVsZXMsIHBlcm1pdHRlZEZpbGVQYXRoUnVsZXMgfSA9IGNvbnRleHQsXG4gICAgICAgIHN0cmluZyA9IGZpbGVQYXRoOyAgLy8vXG5cbiAgaWdub3JlZEZpbGVQYXRoUnVsZXMuc29tZSgoaWdub3JlZEZpbGVQYXRoUnVsZSkgPT4ge1xuICAgIGNvbnN0IG1hdGNoZXMgPSBpZ25vcmVkRmlsZVBhdGhSdWxlLm1hdGNoKHN0cmluZyk7XG5cbiAgICBpZiAobWF0Y2hlcykge1xuICAgICAgY29uc3QgcnVsZSA9IGlnbm9yZWRGaWxlUGF0aFJ1bGUsIC8vL1xuICAgICAgICAgICAgcnVsZVN0cmluZyA9IHJ1bGUuYXNTdHJpbmcoKTtcblxuICAgICAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgICAgIHJ1bGVTdHJpbmdcbiAgICAgIH0pO1xuXG4gICAgICBmaWxlUGF0aElnbm9yZWQgPSB0cnVlO1xuXG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gIH0pO1xuXG4gIHBlcm1pdHRlZEZpbGVQYXRoUnVsZXMuc29tZSgocGVybWl0dGVkRmlsZVBhdGhSdWxlKSA9PiB7XG4gICAgY29uc3QgbWF0Y2hlcyA9IHBlcm1pdHRlZEZpbGVQYXRoUnVsZS5tYXRjaChzdHJpbmcpO1xuXG4gICAgaWYgKG1hdGNoZXMpIHtcbiAgICAgIGNvbnN0IHJ1bGUgPSBwZXJtaXR0ZWRGaWxlUGF0aFJ1bGUsIC8vL1xuICAgICAgICAgICAgcnVsZVN0cmluZyA9IHJ1bGUuYXNTdHJpbmcoKTtcblxuICAgICAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgICAgIHJ1bGVTdHJpbmdcbiAgICAgIH0pO1xuXG4gICAgICBmaWxlUGF0aElnbm9yZWQgPSBmYWxzZTtcblxuICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICB9KTtcblxuICByZXR1cm4gZmlsZVBhdGhJZ25vcmVkO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNEaXJlY3RvcnlQYXRoSWdub3JlZChkaXJlY3RvcnlQYXRoLCBjb250ZXh0KSB7XG4gIGxldCBkaXJlY3RvcnlQYXRoSWdub3JlZCA9IG51bGw7XG5cbiAgZGlyZWN0b3J5UGF0aCA9IHN0cmlwUm9vdERpcmVjdG9yeUZyb21QYXRoKGRpcmVjdG9yeVBhdGgsIGNvbnRleHQpOyAgLy8vXG5cbiAgaWYgKGRpcmVjdG9yeVBhdGggPT09IEVNUFRZX1NUUklORykge1xuICAgIGRpcmVjdG9yeVBhdGhJZ25vcmVkID0gZmFsc2U7XG4gIH0gZWxzZSB7XG4gICAgY29uc3QgeyBpZ25vcmVkRGlyZWN0b3J5UGF0aFJ1bGVzLCBwZXJtaXR0ZWREaXJlY3RvcnlQYXRoUnVsZXMgfSA9IGNvbnRleHQsXG4gICAgICAgICAgc3RyaW5nID0gYWRkVHJhaWxpbmdGb3J3YXJkU2xhc2goZGlyZWN0b3J5UGF0aCk7ICAvLy9cblxuICAgIGlnbm9yZWREaXJlY3RvcnlQYXRoUnVsZXMuc29tZSgoaWdub3JlZERpcmVjdG9yeVBhdGhSdWxlKSA9PiB7XG4gICAgICBjb25zdCBtYXRjaGVzID0gaWdub3JlZERpcmVjdG9yeVBhdGhSdWxlLm1hdGNoKHN0cmluZyk7XG5cbiAgICAgIGlmIChtYXRjaGVzKSB7XG4gICAgICAgIGNvbnN0IHJ1bGUgPSBpZ25vcmVkRGlyZWN0b3J5UGF0aFJ1bGUsIC8vL1xuICAgICAgICAgICAgICBydWxlU3RyaW5nID0gcnVsZS5hc1N0cmluZygpO1xuXG4gICAgICAgIE9iamVjdC5hc3NpZ24oY29udGV4dCwge1xuICAgICAgICAgIHJ1bGVTdHJpbmdcbiAgICAgICAgfSk7XG5cbiAgICAgICAgZGlyZWN0b3J5UGF0aElnbm9yZWQgPSB0cnVlO1xuXG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgcGVybWl0dGVkRGlyZWN0b3J5UGF0aFJ1bGVzLnNvbWUoKHBlcm1pdHRlZERpcmVjdG9yeVBhdGhSdWxlKSA9PiB7XG4gICAgICBjb25zdCBtYXRjaGVzID0gcGVybWl0dGVkRGlyZWN0b3J5UGF0aFJ1bGUubWF0Y2goc3RyaW5nKTtcblxuICAgICAgaWYgKG1hdGNoZXMpIHtcbiAgICAgICAgY29uc3QgcnVsZSA9IHBlcm1pdHRlZERpcmVjdG9yeVBhdGhSdWxlLCAvLy9cbiAgICAgICAgICAgICAgcnVsZVN0cmluZyA9IHJ1bGUuYXNTdHJpbmcoKTtcblxuICAgICAgICBPYmplY3QuYXNzaWduKGNvbnRleHQsIHtcbiAgICAgICAgICBydWxlU3RyaW5nXG4gICAgICAgIH0pO1xuXG4gICAgICAgIGRpcmVjdG9yeVBhdGhJZ25vcmVkID0gZmFsc2U7XG5cbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICByZXR1cm4gZGlyZWN0b3J5UGF0aElnbm9yZWQ7XG59XG4iXSwibmFtZXMiOlsiaXNEaXJlY3RvcnlQYXRoSWdub3JlZCIsImlzRmlsZVBhdGhJZ25vcmVkIiwiZmlsZVBhdGgiLCJjb250ZXh0IiwiZmlsZVBhdGhJZ25vcmVkIiwic3RyaXBSb290RGlyZWN0b3J5RnJvbVBhdGgiLCJpZ25vcmVkRmlsZVBhdGhSdWxlcyIsInBlcm1pdHRlZEZpbGVQYXRoUnVsZXMiLCJzdHJpbmciLCJzb21lIiwiaWdub3JlZEZpbGVQYXRoUnVsZSIsIm1hdGNoZXMiLCJtYXRjaCIsInJ1bGUiLCJydWxlU3RyaW5nIiwiYXNTdHJpbmciLCJPYmplY3QiLCJhc3NpZ24iLCJwZXJtaXR0ZWRGaWxlUGF0aFJ1bGUiLCJkaXJlY3RvcnlQYXRoIiwiZGlyZWN0b3J5UGF0aElnbm9yZWQiLCJFTVBUWV9TVFJJTkciLCJpZ25vcmVkRGlyZWN0b3J5UGF0aFJ1bGVzIiwicGVybWl0dGVkRGlyZWN0b3J5UGF0aFJ1bGVzIiwiYWRkVHJhaWxpbmdGb3J3YXJkU2xhc2giLCJpZ25vcmVkRGlyZWN0b3J5UGF0aFJ1bGUiLCJwZXJtaXR0ZWREaXJlY3RvcnlQYXRoUnVsZSJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7Ozs7Ozs7O1FBbURnQkE7ZUFBQUE7O1FBN0NBQztlQUFBQTs7OzJCQUphO3dCQUNXO3NCQUNHO0FBRXBDLFNBQVNBLGtCQUFrQkMsUUFBUSxFQUFFQyxPQUFPO0lBQ2pELElBQUlDLGtCQUFrQjtJQUV0QkYsV0FBV0csSUFBQUEsZ0NBQTBCLEVBQUNILFVBQVVDLFVBQVcsR0FBRztJQUU5RCxNQUFNLEVBQUVHLG9CQUFvQixFQUFFQyxzQkFBc0IsRUFBRSxHQUFHSixTQUNuREssU0FBU04sVUFBVyxHQUFHO0lBRTdCSSxxQkFBcUJHLElBQUksQ0FBQyxDQUFDQztRQUN6QixNQUFNQyxVQUFVRCxvQkFBb0JFLEtBQUssQ0FBQ0o7UUFFMUMsSUFBSUcsU0FBUztZQUNYLE1BQU1FLE9BQU9ILHFCQUNQSSxhQUFhRCxLQUFLRSxRQUFRO1lBRWhDQyxPQUFPQyxNQUFNLENBQUNkLFNBQVM7Z0JBQ3JCVztZQUNGO1lBRUFWLGtCQUFrQjtZQUVsQixPQUFPO1FBQ1Q7SUFDRjtJQUVBRyx1QkFBdUJFLElBQUksQ0FBQyxDQUFDUztRQUMzQixNQUFNUCxVQUFVTyxzQkFBc0JOLEtBQUssQ0FBQ0o7UUFFNUMsSUFBSUcsU0FBUztZQUNYLE1BQU1FLE9BQU9LLHVCQUNQSixhQUFhRCxLQUFLRSxRQUFRO1lBRWhDQyxPQUFPQyxNQUFNLENBQUNkLFNBQVM7Z0JBQ3JCVztZQUNGO1lBRUFWLGtCQUFrQjtZQUVsQixPQUFPO1FBQ1Q7SUFDRjtJQUVBLE9BQU9BO0FBQ1Q7QUFFTyxTQUFTSix1QkFBdUJtQixhQUFhLEVBQUVoQixPQUFPO0lBQzNELElBQUlpQix1QkFBdUI7SUFFM0JELGdCQUFnQmQsSUFBQUEsZ0NBQTBCLEVBQUNjLGVBQWVoQixVQUFXLEdBQUc7SUFFeEUsSUFBSWdCLGtCQUFrQkUsdUJBQVksRUFBRTtRQUNsQ0QsdUJBQXVCO0lBQ3pCLE9BQU87UUFDTCxNQUFNLEVBQUVFLHlCQUF5QixFQUFFQywyQkFBMkIsRUFBRSxHQUFHcEIsU0FDN0RLLFNBQVNnQixJQUFBQSwrQkFBdUIsRUFBQ0wsZ0JBQWlCLEdBQUc7UUFFM0RHLDBCQUEwQmIsSUFBSSxDQUFDLENBQUNnQjtZQUM5QixNQUFNZCxVQUFVYyx5QkFBeUJiLEtBQUssQ0FBQ0o7WUFFL0MsSUFBSUcsU0FBUztnQkFDWCxNQUFNRSxPQUFPWSwwQkFDUFgsYUFBYUQsS0FBS0UsUUFBUTtnQkFFaENDLE9BQU9DLE1BQU0sQ0FBQ2QsU0FBUztvQkFDckJXO2dCQUNGO2dCQUVBTSx1QkFBdUI7Z0JBRXZCLE9BQU87WUFDVDtRQUNGO1FBRUFHLDRCQUE0QmQsSUFBSSxDQUFDLENBQUNpQjtZQUNoQyxNQUFNZixVQUFVZSwyQkFBMkJkLEtBQUssQ0FBQ0o7WUFFakQsSUFBSUcsU0FBUztnQkFDWCxNQUFNRSxPQUFPYSw0QkFDUFosYUFBYUQsS0FBS0UsUUFBUTtnQkFFaENDLE9BQU9DLE1BQU0sQ0FBQ2QsU0FBUztvQkFDckJXO2dCQUNGO2dCQUVBTSx1QkFBdUI7Z0JBRXZCLE9BQU87WUFDVDtRQUNGO0lBQ0Y7SUFFQSxPQUFPQTtBQUNUIn0=