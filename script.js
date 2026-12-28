
// ADD TASK

let total = 0;

function addTask() {

    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task;

    // COMPLETE TASK
    span.addEventListener("click", function() {
        span.classList.toggle("done");
    });

    // DELETE BUTTON
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function() {
        li.remove();
        total--;
        updateCount();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    total++;
    updateCount();

    input.value = "";
}

// UPDATE TASK COUNT

function updateCount() {
    document.getElementById("count").textContent =
        "Tasks: " + total;
}


// LIVE CLOCK

function updateClock() {

    const now = new Date();

    // DIGITAL TIME
    document.getElementById("digitalTime").textContent =
        now.toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: true,
            timeZone: "Asia/Kolkata"
        });

    // DAY AND DATE
    document.getElementById("dayDate").textContent =
        now.toLocaleDateString("en-IN", {
            weekday: "long",
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "Asia/Kolkata"
        });

    // INDIA TIME PARTS
    const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    }).formatToParts(now);

    const time = {};

    parts.forEach(function(part) {
        time[part.type] = Number(part.value);
    });

    const hours = time.hour;
    const minutes = time.minute;
    const seconds = time.second;

    // ANALOG CLOCK ANGLES
    const hourAngle =
        (hours % 12) * 30 + minutes * 0.5;

    const minuteAngle =
        minutes * 6 + seconds * 0.1;

    const secondAngle =
        seconds * 6;

    document.getElementById("hourHand").style.transform =
        `translateX(-50%) rotate(${hourAngle}deg)`;

    document.getElementById("minuteHand").style.transform =
        `translateX(-50%) rotate(${minuteAngle}deg)`;

    document.getElementById("secondHand").style.transform =
        `translateX(-50%) rotate(${secondAngle}deg)`;
}

// START CLOCK

updateClock();

setInterval(updateClock, 1000);
