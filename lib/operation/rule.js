"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "default", {
    enumerable: true,
    get: function() {
        return ruleOperation;
    }
});
const _rule = require("../utilities/rule");
function ruleOperation(proceed, abort, context) {
    const { dryRun, backup } = context;
    if (dryRun || backup) {
        proceed();
        return;
    }
    const { previous, interactive } = context;
    if (previous || interactive) {
        proceed();
        return;
    }
    const { string } = context, anchored = false, directory = false, rule = (0, _rule.ruleFromStringAnchoredAndDirectory)(string, anchored, directory);
    if (rule === null) {
        abort();
        return;
    }
    Object.assign(context, {
        rule
    });
    proceed();
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcGVyYXRpb24vcnVsZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyJcInVzZSBzdHJpY3RcIjtcblxuaW1wb3J0IHsgcnVsZUZyb21TdHJpbmdBbmNob3JlZEFuZERpcmVjdG9yeSB9IGZyb20gXCIuLi91dGlsaXRpZXMvcnVsZVwiO1xuXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBydWxlT3BlcmF0aW9uKHByb2NlZWQsIGFib3J0LCBjb250ZXh0KSB7XG4gIGNvbnN0IHsgZHJ5UnVuLCBiYWNrdXAgfSA9IGNvbnRleHQ7XG5cbiAgaWYgKGRyeVJ1biB8fCBiYWNrdXApIHtcbiAgICBwcm9jZWVkKCk7XG5cbiAgICByZXR1cm47XG4gIH1cblxuICBjb25zdCB7IHByZXZpb3VzLCBpbnRlcmFjdGl2ZSB9ID0gY29udGV4dDtcblxuICBpZiAocHJldmlvdXMgfHwgaW50ZXJhY3RpdmUpIHtcbiAgICBwcm9jZWVkKCk7XG5cbiAgICByZXR1cm47XG4gIH1cblxuICBjb25zdCB7IHN0cmluZyB9ID0gY29udGV4dCxcbiAgICAgICAgYW5jaG9yZWQgPSBmYWxzZSxcbiAgICAgICAgZGlyZWN0b3J5ID0gZmFsc2UsXG4gICAgICAgIHJ1bGUgPSBydWxlRnJvbVN0cmluZ0FuY2hvcmVkQW5kRGlyZWN0b3J5KHN0cmluZywgYW5jaG9yZWQsIGRpcmVjdG9yeSk7XG5cbiAgaWYgKHJ1bGUgPT09IG51bGwpIHtcbiAgICBhYm9ydCgpO1xuXG4gICAgcmV0dXJuO1xuICB9XG5cbiAgT2JqZWN0LmFzc2lnbihjb250ZXh0LCB7XG4gICAgcnVsZVxuICB9KTtcblxuICBwcm9jZWVkKCk7XG59XG4iXSwibmFtZXMiOlsicnVsZU9wZXJhdGlvbiIsInByb2NlZWQiLCJhYm9ydCIsImNvbnRleHQiLCJkcnlSdW4iLCJiYWNrdXAiLCJwcmV2aW91cyIsImludGVyYWN0aXZlIiwic3RyaW5nIiwiYW5jaG9yZWQiLCJkaXJlY3RvcnkiLCJydWxlIiwicnVsZUZyb21TdHJpbmdBbmNob3JlZEFuZERpcmVjdG9yeSIsIk9iamVjdCIsImFzc2lnbiJdLCJtYXBwaW5ncyI6IkFBQUE7Ozs7K0JBSUE7OztlQUF3QkE7OztzQkFGMkI7QUFFcEMsU0FBU0EsY0FBY0MsT0FBTyxFQUFFQyxLQUFLLEVBQUVDLE9BQU87SUFDM0QsTUFBTSxFQUFFQyxNQUFNLEVBQUVDLE1BQU0sRUFBRSxHQUFHRjtJQUUzQixJQUFJQyxVQUFVQyxRQUFRO1FBQ3BCSjtRQUVBO0lBQ0Y7SUFFQSxNQUFNLEVBQUVLLFFBQVEsRUFBRUMsV0FBVyxFQUFFLEdBQUdKO0lBRWxDLElBQUlHLFlBQVlDLGFBQWE7UUFDM0JOO1FBRUE7SUFDRjtJQUVBLE1BQU0sRUFBRU8sTUFBTSxFQUFFLEdBQUdMLFNBQ2JNLFdBQVcsT0FDWEMsWUFBWSxPQUNaQyxPQUFPQyxJQUFBQSx3Q0FBa0MsRUFBQ0osUUFBUUMsVUFBVUM7SUFFbEUsSUFBSUMsU0FBUyxNQUFNO1FBQ2pCVDtRQUVBO0lBQ0Y7SUFFQVcsT0FBT0MsTUFBTSxDQUFDWCxTQUFTO1FBQ3JCUTtJQUNGO0lBRUFWO0FBQ0YifQ==