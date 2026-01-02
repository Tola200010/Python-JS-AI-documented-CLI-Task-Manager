const fs = require('fs');
const readline = require('readline');

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'General'];

/**
 * Load tasks from a JSON file.
 *
 * @param {string} filename - The name of the file to load tasks from
 * @returns {Object} A dictionary containing tasks organized by day
 */
function loadTasks(filename = 'tasks.json') {
    try {
        const data = fs.readFileSync(filename, 'utf8');
        const loadedTasks = JSON.parse(data);
        // Ensure all days exist in the loaded data
        DAYS.forEach(day => {
            if (!loadedTasks[day]) {
                loadedTasks[day] = [];
            }
        });
        return loadedTasks;
    } catch (error) {
        if (error.code === 'ENOENT') {
            const tasks = {};
            DAYS.forEach(day => {
                tasks[day] = [];
            });
            return tasks;
        }
        throw error;
    }
}

/**
 * Save tasks to a JSON file.
 *
 * @param {Object} tasks - Dictionary containing tasks organized by day
 * @param {string} filename - The name of the file to save tasks to
 */
function saveTasks(tasks, filename = 'tasks.json') {
    fs.writeFileSync(filename, JSON.stringify(tasks, null, 4));
}

/**
 * Create readline interface for user input
 */
function createInterface() {
    return readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });
}

/**
 * Prompt user for input
 */
function prompt(rl, question) {
    return new Promise(resolve => {
        rl.question(question, answer => {
            resolve(answer.trim());
        });
    });
}

async function main() {
    let tasks = loadTasks();
    const rl = createInterface();

    while (true) {
        const cmd = (await prompt(rl, "Enter command (add/edit/done/view/save/load/quit): ")).toLowerCase();

        if (cmd === 'quit') {
            saveTasks(tasks);
            rl.close();
            break;
        }

        else if (cmd === 'add') {
            let day = await prompt(rl, "Enter day: ");
            day = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();
            if (!DAYS.includes(day)) {
                console.log("Invalid day. Please enter one of: " + DAYS.join(', '));
                continue;
            }
            const taskDesc = await prompt(rl, "Enter task: ");
            tasks[day].push({ task: taskDesc, status: 'Pending' });
        }

        else if (cmd === 'done') {
            let day = await prompt(rl, "Enter day: ");
            day = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();
            if (!DAYS.includes(day)) {
                console.log("Invalid day. Please enter one of: " + DAYS.join(', '));
                continue;
            }
            const idxStr = await prompt(rl, "Enter task index: ");
            const idx = parseInt(idxStr);
            if (isNaN(idx)) {
                console.log("Invalid index. Please enter a number.");
            } else if (idx >= 0 && idx < tasks[day].length) {
                tasks[day][idx].status = 'Done';
            } else {
                console.log("Invalid index. Task index out of range.");
            }
        }

        else if (cmd === 'edit') {
            let day = await prompt(rl, "Enter day: ");
            day = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();
            if (!DAYS.includes(day)) {
                console.log("Invalid day. Please enter one of: " + DAYS.join(', '));
                continue;
            }
            const idxStr = await prompt(rl, "Enter task index: ");
            const idx = parseInt(idxStr);
            if (isNaN(idx)) {
                console.log("Invalid index. Please enter a number.");
            } else if (idx >= 0 && idx < tasks[day].length) {
                const newDesc = await prompt(rl, "Enter new task: ");
                tasks[day][idx].task = newDesc;
            } else {
                console.log("Invalid index. Task index out of range.");
            }
        }

        else if (cmd === 'view') {
            let day = await prompt(rl, "Enter day (or leave blank to view all): ");
            day = day.charAt(0).toUpperCase() + day.slice(1).toLowerCase();

            if (day === '') {
                // View all days
                DAYS.forEach(d => {
                    console.log(`${d}:`);
                    if (tasks[d].length === 0) {
                        // Just print empty line after day name
                    } else {
                        tasks[d].forEach((task, i) => {
                            console.log(`  ${i}: ${task.task} - ${task.status}`);
                        });
                    }
                });
            } else if (DAYS.includes(day)) {
                console.log(`${day}:`);
                if (tasks[day].length === 0) {
                    // Just print empty line after day name
                } else {
                    tasks[day].forEach((task, i) => {
                        console.log(`  ${i}: ${task.task} - ${task.status}`);
                    });
                }
            } else {
                console.log("Invalid day. Please enter one of: " + DAYS.join(', '));
            }
        }

        else if (cmd === 'save') {
            let filename = await prompt(rl, "Enter filename (default: tasks.json): ");
            if (!filename) {
                filename = 'tasks.json';
            }
            saveTasks(tasks, filename);
        }

        else if (cmd === 'load') {
            let filename = await prompt(rl, "Enter filename (default: tasks.json): ");
            if (!filename) {
                filename = 'tasks.json';
            }
            tasks = loadTasks(filename);
        }

        else {
            console.log("Invalid command. Please enter add, edit, done, view, save, load, or quit.");
        }
    }
}

if (require.main === module) {
    main();
}
