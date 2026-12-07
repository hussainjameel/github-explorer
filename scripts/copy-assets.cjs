
const fs = require("node:fs");
const path = require("node:path");

const source = path.join(__dirname, "../src/public");
const destination = path.join(__dirname, "../dist/public");

fs.mkdirSync(destination, { recursive: true });

for (const file of ["index.html", "style.css"]) {
    fs.copyFileSync(
        path.join(source, file),
        path.join(destination, file)
    );
}

console.log("Frontend HTML and CSS copied to dist/public");
