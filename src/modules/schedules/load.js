import { hoursLoad } from "../form/hours-load.js";

// Select the date input
const selectedDate = document.getElementById('date');

export function schedulesDays() {
    // get the data from the date input
    const date = selectedDate.value;

    // Render free time slots for scheduling
    hoursLoad({});

}