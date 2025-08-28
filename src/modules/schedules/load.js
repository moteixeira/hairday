import { hoursLoad } from "../form/hours-load.js";
import { fetchScheduleByDay } from "../../services/schedule-fetch-by-day.js";
import { showSchedule } from "./show.js"

// Select the date input
const selectedDate = document.getElementById('date');


export async function schedulesDays() {
    // get the data from the date input
    const date = selectedDate.value;

    // take the date on API 
    const dailySchedules = await fetchScheduleByDay({ date });

    showSchedule({ dailySchedules });
    // Render free time slots for scheduling
    hoursLoad({ date, dailySchedules });

}