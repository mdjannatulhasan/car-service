import React from 'react';
import DatePicker, { registerLocale } from "react-datepicker";
import moment from 'moment';
import { nb } from "date-fns/locale";

registerLocale("nb", nb);

const InputDatePicker = ({ startDate, setStartDate }) => {
    const isWeekday = (date) => {
        const day = date.getDay();
        return day !== 0 && day !== 6;
    };

    return (
        <DatePicker
            selected={startDate}
            filterDate={isWeekday}
            placeholderText="Velg Dato"
            className="reactDatePicker"
            dateFormat="yyyy/MM/dd"
            locale='nb'
            minDate={moment().toDate()}
            onChange={(date) => {
                setStartDate(date);
            }}
        />
    );
};

export default InputDatePicker;