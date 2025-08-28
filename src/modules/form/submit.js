import dayjs from "dayjs";

import { scheduleNew } from '../../services/schedule-new.js';
import { schedulesDays } from "../schedules/load.js";

const form = document.querySelector('form');
const selectedDate = document.getElementById('date');
const clientName = document.getElementById('client');

// Actual Date Input Handling

const inputToday = dayjs(new Date()).format('YYYY-MM-DD');

// Set the default value of the date input to today's date
selectedDate.value = inputToday;

// Set the minimum selectable date to today
selectedDate.min = inputToday;

form.onsubmit = async(event) => {
    // Prevent the default form submission behavior
    event.preventDefault();    

    try {
        const name = clientName.value.trim();

        if(!name){
            alert('Por favor, insira seu nome.');
            clientName.focus();
            return;
        }

        const hourSelected = document.querySelector('.hour-selected');

        if(!hourSelected){
           return alert('Por favor, selecione um horário disponível.');
        }

        const [hour] = hourSelected.innerText.split(':');

        const when = dayjs(selectedDate.value).add(hour, 'hour');

        const id = new Date().getTime().toString();

        await scheduleNew({
            id,
            name,
            when,
        });

        await schedulesDays();
        
        clientName.value = '';
    } catch (error) {
        alert('Ocorreu um erro ao enviar o formulário. Por favor, tente novamente.');
        console.error('Form submission error:', error);
    }

    }