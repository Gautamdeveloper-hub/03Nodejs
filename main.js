const fs = require("fs");
const path = require("path");
// wriet File
// const fileName = "test.text";
// const filePath = path.join(__dirname, fileName);
// // const filePath = path.join(__filename, fileName);
// console.log(__dirname);
// // console.log(__filename);

// const fileWrite = fs.writeFileSync(
//   filePath,
//   "this is a file i ma going to update",
//   "utf-8",
// );
// console.log(fileWrite);

const fileName = "gautam.txt";
const pathName = path.join(__dirname, fileName);

const fileWriteSync = fs.writeFileSync(pathName, "this is my new file");
console.log("file Write:", fileWriteSync);


const fileRename = fs.renameSync(pathName,'updateText.txt');
console.log(fileRename);

//read
// const readFile = fs.readFileSync(pathName,"utf-8");
// console.log(readFile);

// append

// const appendFile = fs.appendFileSync(fileName, "\n this is update file path")
// console.log(appendFile);

// const deleteFile = fs.  unlinkSync(pathName)
// console.log(deleteFile);


