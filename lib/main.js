"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return main;
    }
});
const _find = /*#__PURE__*/ _interop_require_default(require("./action/find"));
const _help = /*#__PURE__*/ _interop_require_default(require("./action/help"));
const _backup = /*#__PURE__*/ _interop_require_default(require("./action/backup"));
const _version = /*#__PURE__*/ _interop_require_default(require("./action/version"));
const _initialise = /*#__PURE__*/ _interop_require_default(require("./action/initialise"));
const _addRootDirectoryPath = /*#__PURE__*/ _interop_require_default(require("./action/addRootDirectoryPath"));
const _listRootDirectoryPaths = /*#__PURE__*/ _interop_require_default(require("./action/listRootDirectoryPaths"));
const _removeRootDirectoryPath = /*#__PURE__*/ _interop_require_default(require("./action/removeRootDirectoryPath"));
const _messages = require("./messages");
const _defaults = require("./defaults");
const _commands = require("./commands");
function _interop_require_default(obj) {
    return obj && obj.__esModule ? obj : {
        default: obj
    };
}
function main(command, argument, options) {
    const { format = _defaults.DEFAULT_FORMAT, dryRun = _defaults.DEFAULT_DRY_RUN, quietly = _defaults.DEFAULT_QUIETLY, previous = _defaults.DEFAULT_PREVIOUS, interactive = _defaults.DEFAULT_INTERACTIVE } = options;
    let { regex = _defaults.DEFAULT_REGEX, string = _defaults.DEFAULT_STRING } = options;
    switch(command){
        case _commands.HELP_COMMAND:
            {
                (0, _help.default)();
                break;
            }
        case _commands.BACKUP_COMMAND:
            {
                (0, _backup.default)();
                break;
            }
        case _commands.VERSION_COMMAND:
            {
                (0, _version.default)();
                break;
            }
        case _commands.INITIALISE_COMMAND:
            {
                (0, _initialise.default)();
                break;
            }
        case _commands.ADD_ROOT_DIRECTORY_PATH_COMMAND:
            {
                const rootDirectoryPath = argument; ///
                (0, _addRootDirectoryPath.default)(rootDirectoryPath);
                break;
            }
        case _commands.LIST_ROOT_DIRECTORY_PATHS_COMMAND:
            {
                (0, _listRootDirectoryPaths.default)();
                break;
            }
        case _commands.REMOVE_ROOT_DIRECTORY_PATH_COMMAND:
            {
                const rootDirectoryPath = argument; ///
                (0, _removeRootDirectoryPath.default)(rootDirectoryPath);
                break;
            }
        case _commands.FIND_COMMAND:
            {
                if (argument === null) {
                    if (!dryRun && !previous && !interactive) {
                        console.log(_messages.NO_ARGUMENT_GIVEN_MESSAGE);
                        break;
                    }
                }
                if (false) {
                ///
                } else if (string) {
                    argument = `"${argument}"`;
                } else if (regex) {
                    argument = `/${argument}/`;
                }
                string = argument; ///
                (0, _find.default)(string, dryRun, format, quietly, previous, interactive);
                break;
            }
        default:
            {
                console.log(_messages.COMMAND_NOT_RECOGNISED_MESSAGE);
                break;
            }
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uL3NyYy9tYWluLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgZmluZEFjdGlvbiBmcm9tIFwiLi9hY3Rpb24vZmluZFwiO1xuaW1wb3J0IGhlbHBBY3Rpb24gZnJvbSBcIi4vYWN0aW9uL2hlbHBcIjtcbmltcG9ydCBiYWNrdXBBY3Rpb24gZnJvbSBcIi4vYWN0aW9uL2JhY2t1cFwiO1xuaW1wb3J0IHZlcnNpb25BY3Rpb24gZnJvbSBcIi4vYWN0aW9uL3ZlcnNpb25cIjtcbmltcG9ydCBpbml0aWFsaXNlQWN0aW9uIGZyb20gXCIuL2FjdGlvbi9pbml0aWFsaXNlXCI7XG5pbXBvcnQgYWRkUm9vdERpcmVjdG9yeVBhdGhBY3Rpb24gZnJvbSBcIi4vYWN0aW9uL2FkZFJvb3REaXJlY3RvcnlQYXRoXCI7XG5pbXBvcnQgbGlzdFJvb3REaXJlY3RvcnlQYXRoc0FjdGlvbiBmcm9tIFwiLi9hY3Rpb24vbGlzdFJvb3REaXJlY3RvcnlQYXRoc1wiO1xuaW1wb3J0IHJlbW92ZVJvb3REaXJlY3RvcnlQYXRoQWN0aW9uIGZyb20gXCIuL2FjdGlvbi9yZW1vdmVSb290RGlyZWN0b3J5UGF0aFwiO1xuXG5pbXBvcnQgeyBOT19BUkdVTUVOVF9HSVZFTl9NRVNTQUdFLCBDT01NQU5EX05PVF9SRUNPR05JU0VEX01FU1NBR0UgfSBmcm9tIFwiLi9tZXNzYWdlc1wiO1xuaW1wb3J0IHsgREVGQVVMVF9SRUdFWCwgREVGQVVMVF9TVFJJTkcsIERFRkFVTFRfRk9STUFULCBERUZBVUxUX0RSWV9SVU4sIERFRkFVTFRfUVVJRVRMWSwgREVGQVVMVF9QUkVWSU9VUywgREVGQVVMVF9JTlRFUkFDVElWRSB9IGZyb20gXCIuL2RlZmF1bHRzXCI7XG5pbXBvcnQgeyBGSU5EX0NPTU1BTkQsXG4gICAgICAgICBIRUxQX0NPTU1BTkQsXG4gICAgICAgICBCQUNLVVBfQ09NTUFORCxcbiAgICAgICAgIFZFUlNJT05fQ09NTUFORCxcbiAgICAgICAgIElOSVRJQUxJU0VfQ09NTUFORCxcbiAgICAgICAgIEFERF9ST09UX0RJUkVDVE9SWV9QQVRIX0NPTU1BTkQsXG4gICAgICAgICBMSVNUX1JPT1RfRElSRUNUT1JZX1BBVEhTX0NPTU1BTkQsXG4gICAgICAgICBSRU1PVkVfUk9PVF9ESVJFQ1RPUllfUEFUSF9DT01NQU5EIH0gZnJvbSBcIi4vY29tbWFuZHNcIjtcblxuZXhwb3J0IGRlZmF1bHQgZnVuY3Rpb24gbWFpbihjb21tYW5kLCBhcmd1bWVudCwgb3B0aW9ucykge1xuICBjb25zdCB7IGZvcm1hdCA9IERFRkFVTFRfRk9STUFULFxuICAgICAgICAgIGRyeVJ1biA9IERFRkFVTFRfRFJZX1JVTixcbiAgICAgICAgICBxdWlldGx5ID0gREVGQVVMVF9RVUlFVExZLFxuICAgICAgICAgIHByZXZpb3VzID0gREVGQVVMVF9QUkVWSU9VUyxcbiAgICAgICAgICBpbnRlcmFjdGl2ZSA9IERFRkFVTFRfSU5URVJBQ1RJVkUgfSA9IG9wdGlvbnM7XG5cbiAgbGV0IHsgcmVnZXggPSBERUZBVUxUX1JFR0VYLCBzdHJpbmcgPSBERUZBVUxUX1NUUklORyB9ID0gb3B0aW9ucztcblxuICBzd2l0Y2ggKGNvbW1hbmQpIHtcbiAgICBjYXNlIEhFTFBfQ09NTUFORDoge1xuICAgICAgaGVscEFjdGlvbigpO1xuXG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjYXNlIEJBQ0tVUF9DT01NQU5EOiB7XG4gICAgICBiYWNrdXBBY3Rpb24oKTtcblxuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgY2FzZSBWRVJTSU9OX0NPTU1BTkQ6IHtcbiAgICAgIHZlcnNpb25BY3Rpb24oKTtcblxuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgY2FzZSBJTklUSUFMSVNFX0NPTU1BTkQ6IHtcbiAgICAgIGluaXRpYWxpc2VBY3Rpb24oKTtcblxuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgY2FzZSBBRERfUk9PVF9ESVJFQ1RPUllfUEFUSF9DT01NQU5EOiB7XG4gICAgICBjb25zdCByb290RGlyZWN0b3J5UGF0aCA9IGFyZ3VtZW50OyAvLy9cblxuICAgICAgYWRkUm9vdERpcmVjdG9yeVBhdGhBY3Rpb24ocm9vdERpcmVjdG9yeVBhdGgpO1xuXG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjYXNlIExJU1RfUk9PVF9ESVJFQ1RPUllfUEFUSFNfQ09NTUFORDoge1xuICAgICAgbGlzdFJvb3REaXJlY3RvcnlQYXRoc0FjdGlvbigpO1xuXG4gICAgICBicmVhaztcbiAgICB9XG5cbiAgICBjYXNlIFJFTU9WRV9ST09UX0RJUkVDVE9SWV9QQVRIX0NPTU1BTkQ6IHtcbiAgICAgIGNvbnN0IHJvb3REaXJlY3RvcnlQYXRoID0gYXJndW1lbnQ7IC8vL1xuXG4gICAgICByZW1vdmVSb290RGlyZWN0b3J5UGF0aEFjdGlvbihyb290RGlyZWN0b3J5UGF0aCk7XG5cbiAgICAgIGJyZWFrO1xuICAgIH1cblxuICAgIGNhc2UgRklORF9DT01NQU5EOiB7XG4gICAgICBpZiAoYXJndW1lbnQgPT09IG51bGwpIHtcbiAgICAgICAgaWYgKCFkcnlSdW4gJiYgIXByZXZpb3VzICYmICFpbnRlcmFjdGl2ZSkge1xuICAgICAgICAgIGNvbnNvbGUubG9nKE5PX0FSR1VNRU5UX0dJVkVOX01FU1NBR0UpO1xuXG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKGZhbHNlKSB7XG4gICAgICAgIC8vL1xuICAgICAgfSBlbHNlIGlmIChzdHJpbmcpIHtcbiAgICAgICAgYXJndW1lbnQgPSBgXCIke2FyZ3VtZW50fVwiYDtcbiAgICAgIH0gZWxzZSBpZiAocmVnZXgpIHtcbiAgICAgICAgYXJndW1lbnQgPSBgLyR7YXJndW1lbnR9L2A7XG4gICAgICB9XG5cbiAgICAgIHN0cmluZyA9IGFyZ3VtZW50OyAgLy8vXG5cbiAgICAgIGZpbmRBY3Rpb24oc3RyaW5nLCBkcnlSdW4sIGZvcm1hdCwgcXVpZXRseSwgcHJldmlvdXMsIGludGVyYWN0aXZlKTtcblxuICAgICAgYnJlYWs7XG4gICAgfVxuXG4gICAgZGVmYXVsdDoge1xuICAgICAgY29uc29sZS5sb2coQ09NTUFORF9OT1RfUkVDT0dOSVNFRF9NRVNTQUdFKTtcblxuICAgICAgYnJlYWs7XG4gICAgfVxuICB9XG59XG4iXSwibmFtZXMiOlsibWFpbiIsImNvbW1hbmQiLCJhcmd1bWVudCIsIm9wdGlvbnMiLCJmb3JtYXQiLCJERUZBVUxUX0ZPUk1BVCIsImRyeVJ1biIsIkRFRkFVTFRfRFJZX1JVTiIsInF1aWV0bHkiLCJERUZBVUxUX1FVSUVUTFkiLCJwcmV2aW91cyIsIkRFRkFVTFRfUFJFVklPVVMiLCJpbnRlcmFjdGl2ZSIsIkRFRkFVTFRfSU5URVJBQ1RJVkUiLCJyZWdleCIsIkRFRkFVTFRfUkVHRVgiLCJzdHJpbmciLCJERUZBVUxUX1NUUklORyIsIkhFTFBfQ09NTUFORCIsImhlbHBBY3Rpb24iLCJCQUNLVVBfQ09NTUFORCIsImJhY2t1cEFjdGlvbiIsIlZFUlNJT05fQ09NTUFORCIsInZlcnNpb25BY3Rpb24iLCJJTklUSUFMSVNFX0NPTU1BTkQiLCJpbml0aWFsaXNlQWN0aW9uIiwiQUREX1JPT1RfRElSRUNUT1JZX1BBVEhfQ09NTUFORCIsInJvb3REaXJlY3RvcnlQYXRoIiwiYWRkUm9vdERpcmVjdG9yeVBhdGhBY3Rpb24iLCJMSVNUX1JPT1RfRElSRUNUT1JZX1BBVEhTX0NPTU1BTkQiLCJsaXN0Um9vdERpcmVjdG9yeVBhdGhzQWN0aW9uIiwiUkVNT1ZFX1JPT1RfRElSRUNUT1JZX1BBVEhfQ09NTUFORCIsInJlbW92ZVJvb3REaXJlY3RvcnlQYXRoQWN0aW9uIiwiRklORF9DT01NQU5EIiwiY29uc29sZSIsImxvZyIsIk5PX0FSR1VNRU5UX0dJVkVOX01FU1NBR0UiLCJmaW5kQWN0aW9uIiwiQ09NTUFORF9OT1RfUkVDT0dOSVNFRF9NRVNTQUdFIl0sIm1hcHBpbmdzIjoiQUFBQTs7OzsrQkFzQkE7OztlQUF3QkE7Ozs2REFwQkQ7NkRBQ0E7K0RBQ0U7Z0VBQ0M7bUVBQ0c7NkVBQ1U7K0VBQ0U7Z0ZBQ0M7MEJBRWdDOzBCQUM2RDswQkFRcEY7Ozs7OztBQUVwQyxTQUFTQSxLQUFLQyxPQUFPLEVBQUVDLFFBQVEsRUFBRUMsT0FBTztJQUNyRCxNQUFNLEVBQUVDLFNBQVNDLHdCQUFjLEVBQ3ZCQyxTQUFTQyx5QkFBZSxFQUN4QkMsVUFBVUMseUJBQWUsRUFDekJDLFdBQVdDLDBCQUFnQixFQUMzQkMsY0FBY0MsNkJBQW1CLEVBQUUsR0FBR1Y7SUFFOUMsSUFBSSxFQUFFVyxRQUFRQyx1QkFBYSxFQUFFQyxTQUFTQyx3QkFBYyxFQUFFLEdBQUdkO0lBRXpELE9BQVFGO1FBQ04sS0FBS2lCLHNCQUFZO1lBQUU7Z0JBQ2pCQyxJQUFBQSxhQUFVO2dCQUVWO1lBQ0Y7UUFFQSxLQUFLQyx3QkFBYztZQUFFO2dCQUNuQkMsSUFBQUEsZUFBWTtnQkFFWjtZQUNGO1FBRUEsS0FBS0MseUJBQWU7WUFBRTtnQkFDcEJDLElBQUFBLGdCQUFhO2dCQUViO1lBQ0Y7UUFFQSxLQUFLQyw0QkFBa0I7WUFBRTtnQkFDdkJDLElBQUFBLG1CQUFnQjtnQkFFaEI7WUFDRjtRQUVBLEtBQUtDLHlDQUErQjtZQUFFO2dCQUNwQyxNQUFNQyxvQkFBb0J6QixVQUFVLEdBQUc7Z0JBRXZDMEIsSUFBQUEsNkJBQTBCLEVBQUNEO2dCQUUzQjtZQUNGO1FBRUEsS0FBS0UsMkNBQWlDO1lBQUU7Z0JBQ3RDQyxJQUFBQSwrQkFBNEI7Z0JBRTVCO1lBQ0Y7UUFFQSxLQUFLQyw0Q0FBa0M7WUFBRTtnQkFDdkMsTUFBTUosb0JBQW9CekIsVUFBVSxHQUFHO2dCQUV2QzhCLElBQUFBLGdDQUE2QixFQUFDTDtnQkFFOUI7WUFDRjtRQUVBLEtBQUtNLHNCQUFZO1lBQUU7Z0JBQ2pCLElBQUkvQixhQUFhLE1BQU07b0JBQ3JCLElBQUksQ0FBQ0ksVUFBVSxDQUFDSSxZQUFZLENBQUNFLGFBQWE7d0JBQ3hDc0IsUUFBUUMsR0FBRyxDQUFDQyxtQ0FBeUI7d0JBRXJDO29CQUNGO2dCQUNGO2dCQUVBLElBQUksT0FBTztnQkFDVCxHQUFHO2dCQUNMLE9BQU8sSUFBSXBCLFFBQVE7b0JBQ2pCZCxXQUFXLENBQUMsQ0FBQyxFQUFFQSxTQUFTLENBQUMsQ0FBQztnQkFDNUIsT0FBTyxJQUFJWSxPQUFPO29CQUNoQlosV0FBVyxDQUFDLENBQUMsRUFBRUEsU0FBUyxDQUFDLENBQUM7Z0JBQzVCO2dCQUVBYyxTQUFTZCxVQUFXLEdBQUc7Z0JBRXZCbUMsSUFBQUEsYUFBVSxFQUFDckIsUUFBUVYsUUFBUUYsUUFBUUksU0FBU0UsVUFBVUU7Z0JBRXREO1lBQ0Y7UUFFQTtZQUFTO2dCQUNQc0IsUUFBUUMsR0FBRyxDQUFDRyx3Q0FBOEI7Z0JBRTFDO1lBQ0Y7SUFDRjtBQUNGIn0=