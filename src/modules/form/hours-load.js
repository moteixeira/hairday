import dayjs from 'dayjs';
import {openingHours} from '../../utils/opening-hours.js';

export function hoursLoad({ date }) {
  
    const opening = openingHours.map((hour) => {
        //return just the hour inside a list item
        const [scheduleHour] = hour.split(':');

        // Add hour in date and verify if its in pass
        const isHourPast = dayjs(date).add(scheduleHour, 'hour').isBefore(dayjs());

  })    
}