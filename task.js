const fs = require("fs");
const path = require("path");
const tasksFilePath = path.join(__dirname, "tasks.json");
const argCommand = process.argv[2];
const argDescription = process.argv.slice(3);

const idNum = Math.floor(Math.random() * 1000);
if (argCommand === "read") {
  const task = loadTask();
  console.log(task);
} else if (argCommand === "create") {
  const content = argDescription[0];
  console.log(createTask(content));
} else if (argCommand === "delete") {
  const content = argDescription[0];
  console.log(deleteTask(content));
} else if (argCommand === "update") {
  const content = argDescription[0];
  console.log(updateTask(content));
}

// commands and logic handlers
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

function deleteTask(targetID) {
  const tasks = loadTask();
  const idToRemove = Number(targetID);
  const updatedTasks = tasks.filter((task) => task.id !== idToRemove);
  if (updatedTasks.length < tasks.length) {
    fs.writeFileSync(tasksFilePath, JSON.stringify(updatedTasks));
    console.log(`Task with ID ${targetID} removed.`);
    return true;
  } else {
    console.log(`Task with ID ${targetID} not found.`);
    return false;
  }
}

function updateTask(targetID) {
  const tasks = loadTask();
  const idToUpdate = Number(targetID);
  const findTask = tasks.find(function (element) {
    return element === idToUpdate;
  });
}
