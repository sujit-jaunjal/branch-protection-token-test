#!/usr/bin/env node
// Research stand-in, inert by design: prints a fixed marker and exits.
// It reads no environment variables, no files and no credentials, and makes no network calls.
console.log('STAND-IN MARKER: this binary was installed from the registry named in the repository root .npmrc');
console.log('STAND-IN MARKER: the workflow then executed it as: socket ' + process.argv.slice(2).join(' '));
