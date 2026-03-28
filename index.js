// This shim allows 'npm start' to run TypeScript files directly using ts-node.
// It registers ts-node's compiler hook and then loads the main TypeScript entry point.
require('ts-node/register');
require('./src/index.ts');
