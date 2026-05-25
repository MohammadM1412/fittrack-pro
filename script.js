// Hämtar sparad data
let workouts = JSON.parse(localStorage.getItem("workouts")) || [];

updateUI();

// Lägg till träningspass
function addWorkout() {

    const exercise = document.getElementById("exercise").value;
    const duration = document.getElementById("duration").value;
    const calories = document.getElementById("calories").value;

    if (exercise === "" || duration === "" || calories === "") {
        alert("Fyll i alla fält!");
        return;
    }

    const workout = {
        exercise,
        duration,
        calories
    };

    workouts.push(workout);

    localStorage.setItem("workouts", JSON.stringify(workouts));

    updateUI();

    document.getElementById("exercise").value = "";
    document.getElementById("duration").value = "";
    document.getElementById("calories").value = "";
}

// Uppdatera gränssnitt
function updateUI() {

    const workoutList = document.getElementById("workoutList");

    workoutList.innerHTML = "";

    let totalCalories = 0;

    workouts.forEach((workout, index) => {

        totalCalories += Number(workout.calories);

        const li = document.createElement("li");

        li.innerHTML = `
            <strong>${workout.exercise}</strong><br>
            Tid: ${workout.duration} min<br>
            Kalorier: ${workout.calories}<br><br>

            <button onclick="deleteWorkout(${index})">
                Ta bort
            </button>
        `;

        workoutList.appendChild(li);
    });

    document.getElementById("totalWorkouts").innerText =
        `Antal pass: ${workouts.length}`;

    document.getElementById("totalCalories").innerText =
        `Totala kalorier: ${totalCalories}`;
}

// Ta bort träningspass
function deleteWorkout(index) {

    workouts.splice(index, 1);

    localStorage.setItem("workouts", JSON.stringify(workouts));

    updateUI();
}

// BMI kalkylator
function calculateBMI() {

    const weight = document.getElementById("weight").value;
    const height = document.getElementById("height").value / 100;

    if (weight === "" || height === "") {
        alert("Fyll i vikt och längd!");
        return;
    }

    const bmi = (weight / (height * height)).toFixed(1);

    let category = "";

    if (bmi < 18.5) {
        category = "Undervikt";
    }
    else if (bmi < 25) {
        category = "Normalvikt";
    }
    else if (bmi < 30) {
        category = "Övervikt";
    }
    else {
        category = "Fetma";
    }

    document.getElementById("bmiResult").innerText =
        `BMI: ${bmi} (${category})`;
}

// Spara vatten
function saveWater() {

    const water = document.getElementById("water").value;

    localStorage.setItem("water", water);

    document.getElementById("waterResult").innerText =
        `Vatten idag: ${water} L`;
}

// Visa sparat vatten
const savedWater = localStorage.getItem("water");

if (savedWater) {
    document.getElementById("waterResult").innerText =
        `Vatten idag: ${savedWater} L`;
}

// Spara mål
function saveGoal() {

    const goal = document.getElementById("goalInput").value;

    localStorage.setItem("goal", goal);

    document.getElementById("goalText").innerText =
        `Mål: ${goal}`;
}

// Visa mål
const savedGoal = localStorage.getItem("goal");

if (savedGoal) {
    document.getElementById("goalText").innerText =
        `Mål: ${savedGoal}`;
}