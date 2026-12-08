const tester = require("tester")
    , tryAsync = require("../lib")
    , Domain = require("domain")
    ;

tester.describe("try-async", test => {
    test.should("return a Domain object", () => {
        const d = tryAsync(() => {}, () => {});
        test.expect(d instanceof Domain.Domain).toBe(true);
    });

    test.should("run the function synchronously", () => {
        let ran = false;
        tryAsync(() => { ran = true; }, () => {});
        test.expect(ran).toBe(true);
    });

    test.should("catch errors thrown asynchronously", cb => {
        tryAsync(() => {
            setTimeout(() => {
                throw new Error("async error");
            }, 10);
        }, err => {
            test.expect(err.message).toBe("async error");
            cb();
        });
    });

    test.should("not call the catch function when there is no error", cb => {
        let called = false;
        tryAsync(() => {
            setTimeout(() => {}, 10);
        }, () => {
            called = true;
        });
        setTimeout(() => {
            test.expect(called).toBe(false);
            cb();
        }, 50);
    });
});
