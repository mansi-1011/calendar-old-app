import React, { useState, useRef } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";


// import '@fullcalendar/react/dist/vdom'; // prevent VDOM warning (optional but useful)
// import '@fullcalendar/core/index.css';
// import '@fullcalendar/daygrid/index.css';
// import '@fullcalendar/timegrid/index.css';

const CalendarPage = () => {
  const calendarRef = useRef(null);
  const [events, setEvents] = useState([
    {
      id: "1",
      title: "Opening Hours",
      start: new Date().setHours(9, 0, 0),
      end: new Date().setHours(17, 0, 0),
      backgroundColor: "#00aaff",
    },
    {
      id: "2",
      title: "Booked Course",
      start: new Date().setHours(11, 0, 0),
      end: new Date().setHours(13, 0, 0),
      backgroundColor: "#ffaa00",
    },
  ]);

  const handleDateClick = (info) => {
    const title = prompt("Enter Booking Title:");
    if (title) {
      const newEvent = {
        id: String(events.length + 1),
        title,
        start: info.date,
        end: new Date(info.date.getTime() + 60 * 60 * 1000), // 1-hour default
        backgroundColor: "#28a745",
      };
      setEvents([...events, newEvent]);
    }
  };

  const handleEventClick = (info) => {
    const newTitle = prompt("Edit Booking Title:", info.event.title);
    if (newTitle !== null) {
      info.event.setProp("title", newTitle);
    }
  };

  const customButtons = {
    addBooking: {
      text: "Add Booking",
      click: () => {
        const calendarApi = calendarRef.current.getApi();
        const view = calendarApi.view;
        const startOfView = view.currentStart;
        const newEvent = {
          id: String(events.length + 1),
          title: "Manual Booking",
          start: new Date(startOfView.setHours(10, 0)),
          end: new Date(startOfView.setHours(11, 0)),
          backgroundColor: "#dc3545",
        };
        setEvents([...events, newEvent]);
      },
    },
  };

  return (
    <div className="calendar-wrapper" style={{ padding: "20px" }}>
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        ref={calendarRef}
        initialView="timeGridWeek"
        headerToolbar={{
          left: "prev,next today addBooking",
          center: "title",
          right: "dayGridMonth,timeGridWeek,timeGridDay",
        }}
        customButtons={customButtons}
        events={events}
        editable={true}
        selectable={true}
        dateClick={handleDateClick}
        eventClick={handleEventClick}
        nowIndicator={true}
        timeZone="local"
        allDaySlot={false}
        height="auto"
      />
    </div>
  );
};

export default CalendarPage;
