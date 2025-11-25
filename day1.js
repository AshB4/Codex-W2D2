const prompt = require("prompt-sync")();

let taskNames = [];
let taskDurations = [];

let repeat;

do{

let name = prompt("Enter a task name: ");
let duration = prompt("Enter the estimated time in hours: ");

taskNames.push(name);
taskDurations.push(duration);

repeat = prompt("Do you want to add another task? (yes/no): ").toLowerCase();
} while (repeat === "yes");  

console.table(taskNames);
console.table(taskDurations);
