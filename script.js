
function selectMood(mood) {

  const result =
    document.getElementById("moodResult");

  const messages = {
    "Happy 😊": "That's lovely! Enjoy your day. 🌸",
    "Calm 😌": "Take your time and enjoy the moment.",
    "Okay 😐": "One step at a time. You've got this!",
    "Worried 😟": "Take a gentle break. You can talk to someone you trust.",
    "Tired 😴": "Remember to give yourself time to rest."
  };

  result.innerText =
    "Your check-in: " + mood + "\n" + messages[mood];
}


let remainingSeconds = 60;
let elapsedSeconds = 0;
let relaxationInterval = null;

function updateTimer() {
  let minutes = Math.floor(remainingSeconds / 60);
  let seconds = remainingSeconds % 60;

  document.getElementById("timer").innerText =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}

function startRelaxation() {

  if (relaxationInterval !== null) return;

  if (remainingSeconds === 0) {
    remainingSeconds = 60;
    elapsedSeconds = 0;
    updateTimer();
  }

  const circle =
    document.getElementById("breathingCircle");

  const message =
    document.getElementById("breathingText");

  relaxationInterval = setInterval(function() {

    elapsedSeconds++;

    remainingSeconds--;

    const inhale = elapsedSeconds % 8 < 4;

    circle.classList.toggle("expand", inhale);

    circle.innerText = inhale ? "Breathe in" : "Breathe out";

    message.innerText = inhale
      ? "Breathe in gently"
      : "Breathe out gently";

    updateTimer();

    if (remainingSeconds <= 0) {
      pauseRelaxation();

      circle.classList.remove("expand");
      circle.innerText = "Finished!";

      message.innerText =
        "Your relaxation break is complete. 🌷";
    }

  }, 1000);
}

function pauseRelaxation() {
  clearInterval(relaxationInterval);
  relaxationInterval = null;

  document.getElementById("breathingText").innerText =
    "Paused. Continue whenever you're ready.";
}

function resetRelaxation() {
  pauseRelaxation();

  remainingSeconds = 60;
  elapsedSeconds = 0;

  updateTimer();

  document.getElementById("breathingCircle")
    .classList.remove("expand");

  document.getElementById("breathingCircle")
    .innerText = "Breathe";

  document.getElementById("breathingText")
    .innerText = "Ready when you are!";
}

updateTimer();

let tasks = [];

function addTask() {

  const input = document.getElementById("taskInput");

  const task = input.value.trim();

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  tasks.push({
    name: task,
    completed: false
  });

  input.value = "";

  displayTasks();
}

function displayTasks() {

  const list = document.getElementById("taskList");

  list.innerHTML = "";

  let completedCount = 0;

  tasks.forEach((task, index) => {

    const li = document.createElement("li");

    if (task.completed) {
      li.classList.add("completed");
      completedCount++;
    }

    const span = document.createElement("span");
    span.textContent = task.name;

    const doneButton = document.createElement("button");
    doneButton.textContent = task.completed ? "Undo" : "Done";

    doneButton.onclick = function() {
      tasks[index].completed = !tasks[index].completed;
      displayTasks();
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function() {
      tasks.splice(index, 1);
      displayTasks();
    };

    li.appendChild(span);
    li.appendChild(doneButton);
    li.appendChild(deleteButton);

    list.appendChild(li);

  });

  document.getElementById("taskProgress").innerText =
    "Completed: " + completedCount + " / " + tasks.length;
}

const quotes = [
  "You are doing better than you think. 💜",
  "Small steps still move you forward. 🌷",
  "You deserve time to rest. 🌿",
  "Every day is a new opportunity. ☀️",
  "You don't have to be perfect to make progress.",
  "Your efforts matter. ✨",
  "Be gentle with yourself today.",
  "One thing at a time is enough. 🌻",
  "You can learn from every experience.",
  "Your future is built one step at a time."
];

function newQuote() {

  const randomIndex =
    Math.floor(Math.random() * quotes.length);

  document.getElementById("quoteText").innerText =
    quotes[randomIndex];
}

function updateHabits() {

  const checkboxes =
    document.querySelectorAll(
      ".habit-list input[type='checkbox']"
    );

  let completed = 0;

  checkboxes.forEach(function(box) {
    if (box.checked) {
      completed++;
    }
  });

  const total = checkboxes.length;

  const percentage =
    total === 0 ? 0 : (completed / total) * 100;

  document.getElementById("habitProgress").innerText =
    "Completed: " + completed + " / " + total;

  document.getElementById("progressBar").style.width =
    percentage + "%";
}

let journalEntries = [];

function loadJournal() {
  try {
    const saved = localStorage.getItem("mindspaceJournal");
    journalEntries = saved ? JSON.parse(saved) : [];

    if (!Array.isArray(journalEntries)) {
      journalEntries = [];
    }
  } catch (error) {
    journalEntries = [];
  }

  displayJournal();
}

function saveJournal() {

  const input =
    document.getElementById("journalInput");

  const text = input.value.trim();

  if (text === "") {
    alert("Please write something first.");
    return;
  }

  journalEntries.unshift({
    text: text,
    date: new Date().toLocaleDateString()
  });

  try {
    localStorage.setItem(
      "mindspaceJournal",
      JSON.stringify(journalEntries)
    );
  } catch (error) {
    alert("Unable to save on this device.");
    journalEntries.shift();
    return;
  }

  input.value = "";

  displayJournal();
}

function displayJournal() {

  const container =
    document.getElementById("journalEntries");

  container.innerHTML = "";

  journalEntries.forEach(function(entry, index) {

    const card = document.createElement("div");
    card.className = "journal-entry";

    const date = document.createElement("small");
    date.textContent = entry.date;

    const paragraph = document.createElement("p");
    paragraph.textContent = entry.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = function() {
      deleteJournal(index);
    };

    card.appendChild(date);
    card.appendChild(paragraph);
    card.appendChild(deleteButton);

    container.appendChild(card);
  });
}

function deleteJournal(index) {

  journalEntries.splice(index, 1);

  localStorage.setItem(
    "mindspaceJournal",
    JSON.stringify(journalEntries)
  );

  displayJournal();
}

loadJournal();
