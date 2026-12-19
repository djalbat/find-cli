"use strict";
Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "executeOperations", {
    enumerable: true,
    get: function() {
        return executeOperations;
    }
});
const _necessary = require("necessary");
const { whilst } = _necessary.asynchronousUtilities;
function executeOperations(operations, callback, context) {
    let completed = true;
    const operationsLength = operations.length, lastIndex = operationsLength - 1;
    whilst((next, done, context, index)=>{
        if (index > lastIndex) {
            done();
            return;
        }
        const operation = operations[index], proceed = next; ///
        operation(proceed, ()=>{
            completed = false;
            done();
        }, context);
    }, done, context);
    function done() {
        callback(completed);
    }
}

//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy91dGlsaXRpZXMvb3BlcmF0aW9uLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIlwidXNlIHN0cmljdFwiO1xuXG5pbXBvcnQgeyBhc3luY2hyb25vdXNVdGlsaXRpZXMgfSBmcm9tIFwibmVjZXNzYXJ5XCI7XG5cbmNvbnN0IHsgd2hpbHN0IH0gPSBhc3luY2hyb25vdXNVdGlsaXRpZXM7XG5cbmV4cG9ydCBmdW5jdGlvbiBleGVjdXRlT3BlcmF0aW9ucyhvcGVyYXRpb25zLCBjYWxsYmFjaywgY29udGV4dCkge1xuICBsZXQgY29tcGxldGVkID0gdHJ1ZTtcblxuICBjb25zdCBvcGVyYXRpb25zTGVuZ3RoID0gb3BlcmF0aW9ucy5sZW5ndGgsXG4gICAgICAgIGxhc3RJbmRleCA9IG9wZXJhdGlvbnNMZW5ndGggLSAxO1xuXG4gIHdoaWxzdCgobmV4dCwgZG9uZSwgY29udGV4dCwgaW5kZXgpID0+IHtcbiAgICBpZiAoaW5kZXggPiBsYXN0SW5kZXgpIHtcbiAgICAgIGRvbmUoKTtcblxuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGNvbnN0IG9wZXJhdGlvbiA9IG9wZXJhdGlvbnNbaW5kZXhdLFxuICAgICAgICAgIHByb2NlZWQgPSBuZXh0OyAvLy9cblxuICAgIG9wZXJhdGlvbihwcm9jZWVkLCAoKSA9PiB7XG4gICAgICBjb21wbGV0ZWQgPSBmYWxzZTtcblxuICAgICAgZG9uZSgpO1xuICAgIH0sIGNvbnRleHQpO1xuICB9LCBkb25lLCBjb250ZXh0KTtcblxuICBmdW5jdGlvbiBkb25lKCkge1xuICAgIGNhbGxiYWNrKGNvbXBsZXRlZCk7XG4gIH1cbn1cbiJdLCJuYW1lcyI6WyJleGVjdXRlT3BlcmF0aW9ucyIsIndoaWxzdCIsImFzeW5jaHJvbm91c1V0aWxpdGllcyIsIm9wZXJhdGlvbnMiLCJjYWxsYmFjayIsImNvbnRleHQiLCJjb21wbGV0ZWQiLCJvcGVyYXRpb25zTGVuZ3RoIiwibGVuZ3RoIiwibGFzdEluZGV4IiwibmV4dCIsImRvbmUiLCJpbmRleCIsIm9wZXJhdGlvbiIsInByb2NlZWQiXSwibWFwcGluZ3MiOiJBQUFBOzs7OytCQU1nQkE7OztlQUFBQTs7OzJCQUpzQjtBQUV0QyxNQUFNLEVBQUVDLE1BQU0sRUFBRSxHQUFHQyxnQ0FBcUI7QUFFakMsU0FBU0Ysa0JBQWtCRyxVQUFVLEVBQUVDLFFBQVEsRUFBRUMsT0FBTztJQUM3RCxJQUFJQyxZQUFZO0lBRWhCLE1BQU1DLG1CQUFtQkosV0FBV0ssTUFBTSxFQUNwQ0MsWUFBWUYsbUJBQW1CO0lBRXJDTixPQUFPLENBQUNTLE1BQU1DLE1BQU1OLFNBQVNPO1FBQzNCLElBQUlBLFFBQVFILFdBQVc7WUFDckJFO1lBRUE7UUFDRjtRQUVBLE1BQU1FLFlBQVlWLFVBQVUsQ0FBQ1MsTUFBTSxFQUM3QkUsVUFBVUosTUFBTSxHQUFHO1FBRXpCRyxVQUFVQyxTQUFTO1lBQ2pCUixZQUFZO1lBRVpLO1FBQ0YsR0FBR047SUFDTCxHQUFHTSxNQUFNTjtJQUVULFNBQVNNO1FBQ1BQLFNBQVNFO0lBQ1g7QUFDRiJ9