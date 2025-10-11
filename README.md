# **TaskCLI: A Command-Line Task Manager** 📝

## still needs works but abandoned; cuz !exciting

## Overview

TaskCLI is a lightweight and efficient command-line interface (CLI) application built with Node.js, designed to help you manage your daily tasks directly from the terminal. It provides fundamental CRUD (Create, Read, Update, Delete) operations, storing your tasks persistently in a local JSON file.

## Features

- **Task Creation**: Add new tasks with a description.
- **Task Listing**: View all your existing tasks, including their status.
- **Task Deletion**: Remove tasks using their unique ID.
- **Task Updating**: Modify the description of an existing task.
- **Persistent Storage**: All tasks are saved to a local `tasks.json` file, ensuring your data is retained between sessions.

## Usage

TaskCLI is executed via Node.js from your terminal, accepting various commands and arguments to manage your tasks.

### Creating a New Task

To add a new task, use the `create` command followed by the task's description.

```bash
node task.js create "My important new task"
```

**Example Output:**

```
succesfully created a new task
{ id: 123, description: 'My important new task', isDone: false, inProg: false }
```

### Listing All Tasks

To view all tasks currently stored, use the `read` command.

```bash
node task.js read
```

**Example Output:**

```json
[
  {
    "id": 887,
    "description": "go to market",
    "isDone": false,
    "inProg": false
  },
  {
    "id": 62,
    "description": "i love zen",
    "isDone": false,
    "inProg": false
  },
  {
    "id": 123,
    "description": "My important new task",
    "isDone": false,
    "inProg": false
  }
]
```

### Deleting a Task

To remove a task, use the `delete` command followed by the unique ID of the task you wish to remove.

```bash
node task.js delete 887
```

**Example Output:**

```
Task with ID 887 removed.
true
```

### Updating a Task Description

To modify the description of an existing task, use the `update` command, providing the task's ID and the new description.

```bash
node task.js update 62 "Complete project documentation"
```

**Example Output:**

```
succesfully updated task
{ id: 62, description: 'Complete project documentation', isDone: false, inProg: false }
```

## Technologies Used

| Technology  | Description                                         |
| :---------- | :-------------------------------------------------- |
| Node.js     | JavaScript runtime for server-side execution.       |
| fs Module   | Node.js built-in module for file system operations. |
| path Module | Node.js built-in module for handling file paths.    |

[project file](https://roadmap.sh/projects/task-tracker)
