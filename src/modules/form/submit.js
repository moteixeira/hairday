import dayjs from "dayjs";

const form = document.querySelector('form');
const selectedDate = document.getElementById('date');

// Actual Date Input Handling

const inputToday = dayjs(new Date()).format('YYYY-MM-DD');

// Set the default value of the date input to today's date
selectedDate.value = inputToday;

// Set the minimum selectable date to today
selectedDate.min = inputToday;

form.onsubmit = (event) => {
    // Prevent the default form submission behavior
    event.preventDefault();    
}