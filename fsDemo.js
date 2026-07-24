import fs from "fs";
import fs from "fs/promises";

fs.readFile("./text.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});

const data = fs.readFileSync("./text.txt", "utf8");
console.log(data);

fs.readFile("./text.txt", "utf-8")
  .then((data) => console.log(data))
  .catch((err) => console.log(err));

const readFile = async () => {
  try {
    const data = await fs.readFile("./text.txt", "utf8");
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};

const writeFile = async () => {
  try {
    await fs.writeFile("./text.txt", "I am writting to this file");
    console.log("writing to file...");
  } catch (error) {
    console.log(error);
  }
};

writeFile();
readFile();
