# Errors

For both errors there are more ways to trigger it but these were the easiest to replicate in a small as possible repo.

## ReflectionObject$6.prototype
This error happens when I add `const weaviate = getWeaviateClient()` to a tool e.g. in `weather-tool.ts` 
When you comment this line and build again you won't see the error

### Steps to reproduce
Make sure const weaviate = getWeaviateClient() is uncommented in `weather-tool.ts`
make sure logger: logger is commented in `index.ts` otherwise it might show the wrong error
```
npm i
npm run build
node --import=./.mastra/output/instrumentation.mjs .mastra/output/index.mjs
```
Error message
```
file:///Users/.../Documents/Projects/.../testmastra/.mastra/output/mastra.mjs:200943
((Namespace$4.prototype = Object.create(ReflectionObject$6.prototype)).constructor = Namespace$4).className = "Namespace";
                                                           ^

TypeError: Cannot read properties of undefined (reading 'prototype')
    at file:///Users/.../Documents/Projects/.../testmastra/.mastra/output/mastra.mjs:200943:60
    at ModuleJob.run (node:internal/modules/esm/module_job:234:25)
    at async ModuleLoader.import (node:internal/modules/esm/loader:473:24)
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:123:5)
```

## throw new ERR_INVALID_ARG_TYPE('superCtor', 'Function', superCtor);
This error happens when I replace the logger with a new Pino logger that I've overwritten with a class.
(See `logger.ts`)

Make sure logger: logger is uncommented in index.ts
Make sure weaviate = getWeaviateClient() is comented in `weather-tools.ts` otherwise you might show the wrong error
```
npm i
npm run build
node --import=./.mastra/output/instrumentation.mjs .mastra/output/index.mjs
```

Error message
```
node:util:327
    throw new ERR_INVALID_ARG_TYPE('superCtor', 'Function', superCtor);
          ^

TypeError [ERR_INVALID_ARG_TYPE]: The "superCtor" argument must be of type function. Received undefined
    at inherits (node:util:327:11)
    at file:///Users/.../Documents/Projects/.../reproduced-mastra-error/.mastra/output/mastra.mjs:203541:1
    at ModuleJob.run (node:internal/modules/esm/module_job:234:25)
    at async ModuleLoader.import (node:internal/modules/esm/loader:473:24)
    at async asyncRunEntryPointWithESMLoader (node:internal/modules/run_main:123:5) {
  code: 'ERR_INVALID_ARG_TYPE'
```

