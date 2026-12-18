/* ---------- Demo 1: Counter ---------- */
let count = 0;
const countDisplay = document.getElementById('count');

function updateCount() {
    countDisplay.textContent = count;

    if (count > 0) {
        countDisplay.style.color = 'green';
    } else if (count < 0) {
        countDisplay.style.color = 'red';
    } else {
        countDisplay.style.color = 'black';
    }
}

document.getElementById('plus').addEventListener('click', function () {
    count++;
    updateCount();
});

document.getElementById('minus').addEventListener('click', function () {
    count--;
    updateCount();
});

document.getElementById('reset').addEventListener('click', function () {
    count = 0;
    updateCount();
});


/* ---------- Demo 2: Form validation ---------- */
const form = document.getElementById('signupForm');

form.addEventListener('submit', function (event) {
    event.preventDefault(); // stop the page from reloading

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const result = document.getElementById('result');

    // Clear old messages
    nameError.textContent = '';
    emailError.textContent = '';
    passwordError.textContent = '';
    result.textContent = '';

    let valid = true;

    if (name.length < 3) {
        nameError.textContent = 'Name must be at least 3 characters.';
        valid = false;
    }

    // Simple email pattern: something@something.something
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        emailError.textContent = 'Please enter a valid email address.';
        valid = false;
    }

    if (password.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters.';
        valid = false;
    }

    if (valid) {
        result.textContent = 'Thanks, ' + name + '! Your form is valid.';
        form.reset();
    }
});


/* ---------- Demo 3: To-do list ---------- */
let tasks = []; // each task is an object: { text: '...', done: false }

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTask');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

function renderTasks() {
    taskList.innerHTML = ''; // clear the list, then rebuild it from the array

    tasks.forEach(function (task, index) {
        const li = document.createElement('li');
        li.textContent = task.text;

        if (task.done) {
            li.classList.add('done');
        }

        // Clicking the item toggles done / not done
        li.addEventListener('click', function () {
            tasks[index].done = !tasks[index].done;
            renderTasks();
        });

        // Delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', function (event) {
            event.stopPropagation(); // don't also toggle the task
            tasks.splice(index, 1);  // remove 1 item at this position
            renderTasks();
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });

    const remaining = tasks.filter(function (task) {
        return !task.done;
    }).length;

    taskCount.textContent = remaining + ' task(s) remaining';
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') {
        return; // ignore empty tasks
    }
    tasks.push({ text: text, done: false });
    taskInput.value = '';
    renderTasks();
}

addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Show the starting state
updateCount();
renderTasks();