import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { isWindowsWebKitMediaControlError } = createRequire(import.meta.url)("../browser-page-errors.cjs");

const environment = { platform: "win32", browserName: "webkit" };
const nativeError = {
  name: "RangeError",
  message: "Temporal.Duration properties must be finite and of consistent sign",
  stack: "RangeError: Temporal.Duration properties must be finite and of consistent sign\n    at format (undefined:423:73)\n    at commitProperty (:423:73)\n    at commit (:320:20)\n    at performScheduledLayout (:339:95)",
};

test("recognizes only the recorded Windows WebKit user-agent control exception", () => {
  assert.equal(isWindowsWebKitMediaControlError(nativeError, environment), true);
  for (const changed of [
    { ...nativeError, stack: nativeError.stack.replace("undefined:423:73", "https://aaryamody.app/assets/js/app.js:423:73") },
    { ...nativeError, stack: nativeError.stack + "\n    at https://aaryamody.app/assets/js/app.js:1:1" },
    { ...nativeError, stack: nativeError.stack.replace("423:73", "424:73") },
    { ...nativeError, message: "Another RangeError" },
    { ...nativeError, name: "Error" },
    { ...nativeError, stack: undefined },
  ]) assert.equal(isWindowsWebKitMediaControlError(changed, environment), false);
  assert.equal(isWindowsWebKitMediaControlError(nativeError, { ...environment, platform: "linux" }), false);
  assert.equal(isWindowsWebKitMediaControlError(nativeError, { ...environment, browserName: "chromium" }), false);
});
