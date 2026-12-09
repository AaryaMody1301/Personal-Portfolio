// Playwright 1.61.1 / Windows WebKit 26.5 can throw while laying out its
// built-in video time label before metadata loads. This stack comes from the
// isolated user-agent controls world, not from portfolio JavaScript. Keep the
// exception exact and platform-specific; changed stacks must be investigated.
function isWindowsWebKitMediaControlError(error, { platform, browserName }) {
  return platform === "win32" && browserName === "webkit" &&
    error.name === "RangeError" &&
    error.message === "Temporal.Duration properties must be finite and of consistent sign" &&
    /^RangeError: Temporal\.Duration properties must be finite and of consistent sign\n\s+at format \(undefined:423:73\)\n\s+at commitProperty \(:423:73\)\n\s+at commit \(:320:20\)/.test(error.stack || "") &&
    !/(?:https?:\/\/|\/assets\/|\\assets\\)/.test(error.stack);
}

module.exports = { isWindowsWebKitMediaControlError };
