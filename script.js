// ===========================
// HOW TO SELECT HTML ELEMENTS
// ===========================
// document.getElementById("id") → finds element by its id
// element.innerHTML = "text"    → changes content inside element
// element.value                 → gets what user typed in input box


// ===========================
// PROJECT 1: GREETING MACHINE
// ===========================
function greetUser() {

    // Get what user typed in the input box
    let name = document.getElementById("nameInput").value

    // Check if they actually typed something
    if (name === "") {
        document.getElementById("greetResult").innerHTML = "Please enter your name!"
        return
    }

    // Get current hour to decide greeting
    let hour = new Date().getHours()
    let greeting = ""

    if (hour < 12) {
        greeting = "Good Morning"
    } else if (hour < 17) {
        greeting = "Good Afternoon"
    } else {
        greeting = "Good Evening"
    }

    // Show the result on the page
    document.getElementById("greetResult").innerHTML = 
        greeting + ", " + name + "! Welcome to JavaScript! 🎉"
}


// ===========================
// PROJECT 2: CALCULATOR
// ===========================
function calculate(operator) {

    // Get the two numbers user typed
    let num1 = parseFloat(document.getElementById("num1").value)
    let num2 = parseFloat(document.getElementById("num2").value)

    // Check if both numbers are entered
    if (isNaN(num1) || isNaN(num2)) {
        document.getElementById("calcResult").innerHTML = "Please enter both numbers!"
        return
    }

    let result = 0

    // Decide what operation to do
    if (operator === "+") {
        result = num1 + num2
    } else if (operator === "-") {
        result = num1 - num2
    } else if (operator === "*") {
        result = num1 * num2
    } else if (operator === "/") {
        if (num2 === 0) {
            document.getElementById("calcResult").innerHTML = "Cannot divide by zero!"
            return
        }
        result = num1 / num2
    }

    document.getElementById("calcResult").innerHTML = "Answer: " + result
}


// ===========================
// PROJECT 3: TO DO LIST
// ===========================
function addTask() {

    let taskText = document.getElementById("taskInput").value

    if (taskText === "") {
        alert("Please enter a task!")
        return
    }

    // Create a new <li> element
    let li = document.createElement("li")

    // Put the task text inside it
    li.innerHTML = taskText + 
        "<button onclick='deleteTask(this)'>🗑️ Delete</button>"

    // Add the li to the ul list on page
    document.getElementById("taskList").appendChild(li)

    // Clear the input box
    document.getElementById("taskInput").value = ""
}

function deleteTask(button) {
    // Remove the parent li of whichever delete button was clicked
    button.parentElement.remove()
}


// ===========================
// PROJECT 4: COLOR CHANGER
// ===========================
function changeColor(color) {
    document.body.style.backgroundColor = color
}

function resetColor() {
    document.body.style.backgroundColor = "#f4f4f4"
}


// ===========================
// PROJECT 5: COUNTDOWN TIMER
// ===========================
let timerInterval = null  // stores the timer so we can stop it

function startTimer() {

    // Stop any existing timer first
    stopTimer()

    let seconds = parseInt(document.getElementById("timerInput").value)

    if (isNaN(seconds) || seconds <= 0) {
        alert("Please enter a valid number of seconds!")
        return
    }

    // Show starting number immediately
    document.getElementById("timerDisplay").innerHTML = seconds

    // setInterval runs a function every X milliseconds
    // 1000 milliseconds = 1 second
    timerInterval = setInterval(function() {
        seconds = seconds - 1
        document.getElementById("timerDisplay").innerHTML = seconds

        if (seconds <= 0) {
            stopTimer()
            document.getElementById("timerDisplay").innerHTML = "⏰ Time's Up!"
        }
    }, 1000)
}

function stopTimer() {
    clearInterval(timerInterval)
}