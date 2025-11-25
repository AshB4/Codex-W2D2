/** @format */

let taskNames = [];
let taskDurations = [];

taskNames.push("Review Pull Requests");
taskDurations.push(1.5);

taskNames.push("Write Documentation");
taskDurations.push(4);

taskNames.push("Fix Database Bug");
taskDurations.push(0.75);

taskNames.push("Client Meeting Prep");
taskDurations.push(2);

taskNames.push("Deploy New Feature");
taskDurations.push(3.5);

console.table(taskNames);
console.table(taskDurations);
