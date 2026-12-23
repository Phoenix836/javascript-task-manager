// ==========================================
// JAVASCRIPT TASK MANAGER
// Developer: Sindi Livingstone
// Version 1.4 - Core Logic Complete
// ==========================================

console.log("=== SINDI'S JAVASCRIPT TASK MANAGER ===");


// ==========================================
// 1. TASK STORAGE
// ==========================================

const tasks = [];

let nextTaskId = 1;


// ==========================================
// 2. ADD TASK FUNCTION
// ==========================================

function addTask(title, priority = "Medium") {

    const newTask = {
        id: nextTaskId,
        title: title,
        priority: priority,
        completed: false
    };

    tasks.push(newTask);

    nextTaskId++;

    console.log("Task added:", newTask);

    return newTask;
}


// ==========================================
// 3. DISPLAY TASKS FUNCTION
// ==========================================

function displayTasks() {

    console.log("=== CURRENT TASKS ===");

    if (tasks.length === 0) {
        console.log("No tasks available.");
        return;
    }

    for (const task of tasks) {

        console.log(`Task ${task.id}: ${task.title}`);
        console.log(`Priority: ${task.priority}`);
        console.log(`Completed: ${task.completed}`);

    }
}


// ==========================================
// 4. COMPLETE TASK FUNCTION
// ==========================================

function completeTask(taskId) {

    const task = tasks.find(function(task) {
        return task.id === taskId;
    });

    if (task) {

        task.completed = true;

        console.log(`Task completed: ${task.title}`);

    } else {

        console.log("Task not found.");

    }
}


// ==========================================
// 5. UPDATE TASK FUNCTION
// ==========================================

function updateTask(taskId, newTitle, newPriority) {

    const task = tasks.find(function(task) {
        return task.id === taskId;
    });

    if (task) {

        task.title = newTitle;
        task.priority = newPriority;

        console.log(`Task updated: ${task.title}`);

    } else {

        console.log("Task not found.");

    }
}


// ==========================================
// 6. DELETE TASK FUNCTION
// ==========================================

function deleteTask(taskId) {

    const taskIndex = tasks.findIndex(function(task) {
        return task.id === taskId;
    });

    if (taskIndex !== -1) {

        const removedTask = tasks.splice(taskIndex, 1);

        console.log(
            `Task deleted: ${removedTask[0].title}`
        );

    } else {

        console.log("Task not found.");

    }
}


// ==========================================
// 7. TASK STATISTICS FUNCTION
// ==========================================

function displayStatistics() {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pendingTasks = tasks.filter(function(task) {
        return !task.completed;
    }).length;

    console.log("=== TASK MANAGER STATISTICS ===");

    console.log("Total tasks:", totalTasks);
    console.log("Completed tasks:", completedTasks);
    console.log("Pending tasks:", pendingTasks);

}


// ==========================================
// 8. TEST OUR TASK MANAGER
// ==========================================

// Create sample tasks.

addTask("Complete JavaScript lesson", "High");
addTask("Update GitHub portfolio");
addTask("Build Task Manager", "High");


// Display original tasks.

console.log("=== ORIGINAL TASKS ===");

displayTasks();


// Complete Task 1.

completeTask(1);


// Update Task 2.

updateTask(
    2,
    "Update JavaScript GitHub portfolio",
    "High"
);


// Delete Task 2.

deleteTask(2);


// Display remaining tasks.

console.log("=== FINAL TASK LIST ===");

displayTasks();


// Display statistics.

displayStatistics();


// ==========================================
// END OF TASK MANAGER VERSION 1.4
// ==========================================