const fs = require("fs");
const path = require("path");
const tasksFilePath = path.join(__dirname, "tasks.json");
const argCommand = process.argv[2];
const argDescription = process.argv.slice(3);

const idNum = Math.floor(Math.random() * 1000);
function loadTask() {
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

function createTask(data) {
  const tasks = loadTask();
  try {
    const newTask = {
      id: idNum,
      description: data,
      isDone: false,
      inProg: false,
    };

    tasks.push(newTask);
    fs.writeFileSync(tasksFilePath, JSON.stringify(tasks));
    console.log("succesfully created a new task");
    return newTask;
  } catch (error) {
    console.error(error);
  }
}

if (argCommand === "read") {
  const task = loadTask();
  console.log(task);
} else if (argCommand === "create") {
  const content = argDescription[0];
  console.log(createTask(content));
}
