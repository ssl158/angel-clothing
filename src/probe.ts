import os from "node:os"

const platform: string = os.platform();
console.log(`None ${process.version} on ${platform}`)

