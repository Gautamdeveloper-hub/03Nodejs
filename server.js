const { log } = require("console");
const fs = require("fs");

const path = require("path");

const fileWrite = "Sumi.txt";
const filePath = path.join(__dirname, fileWrite);
console.log(filePath);

// const writeFile = fs.writeFileSync(filePath, "this is new file", "utf-8");
// console.log(writeFile);

//  const appendFile = fs.appendFileSync(filePath, " \nthis is a update of file sumi");
//  console.log(appendFile);

// const deleteFile = fs.unlinkSync(filePath);
//  console.log(deleteFile);

// const readFile = fs.readFileSync(filePath,"utf-8")
// console.log(readFile);

const rename = fs.renameSync(filePath,"gautamUpdate.txt")
console.log(rename);



