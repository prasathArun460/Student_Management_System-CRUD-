console.log("Script started");
const fs = require('fs');
fs.writeFileSync('output.txt', 'Hello from Node script\n' + new Date().toString());
console.log("Script finished");
