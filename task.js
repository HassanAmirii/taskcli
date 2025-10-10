const fs = require("fs");
const path = require("path");
const tasksFilePath = path.join(__dirname, "tasks.json");
const argCommand = process.argv[2];
const argDescription = process.argv.slice(3);

function loadtask() {
  try {
    const data = fs.readFileSync(tasksFilePath, "utf8");
    return JSON.parse(data);
  } catch (err) {
    if (err.code === "ENOENT") {
      const emptyJson = "[]";
      fs.writeFileSync(tasksFilePath, emptyJson);
      console.log("Task file not found. Created a new empty file.");
      return [];
    }
    console.error("error loading file", err);
    return [];
  }
}

if (argCommand === "read") {
  const task = loadtask();
  console.log(task);
}
