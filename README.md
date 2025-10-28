# reproduced-mastra-error

## Errors

### ReflectionObject$6.prototype
This error happens when I add `const weaviate = getWeaviateClient()` to a tool e.g. in `weather-tool.ts` 
When you comment this line and build again you won't see the error

#### Steps to reproduce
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
