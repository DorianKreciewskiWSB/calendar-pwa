import React, { useState, useEffect } from "react";
import {
  Calendar,
  Plus,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  X,
  Check,
  Trash2,
} from "lucide-react";

const CalendarApp = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: "",
    startTime: "09:00",
    endTime: "10:00",
    location: "",
    description: "",
    color: "#1a73e8",
  });

  const colors = [
    { name: "Niebieski", value: "#1a73e8" },
    { name: "Czerwony", value: "#d50000" },
    { name: "Zielony", value: "#0b8043" },
    { name: "Fioletowy", value: "#8e24aa" },
    { name: "Pomarańczowy", value: "#e67c73" },
  ];

  // Wczytaj wydarzenia przy starcie
  useEffect(() => {
    const stored = localStorage.getItem("calendar-events");
    if (stored) {
      try {
        setEvents(JSON.parse(stored));
      } catch (error) {
        console.error("Błąd wczytywania wydarzeń:", error);
      }
    }
  }, []);

  // Zapisz wydarzenia do localStorage
  const saveEvents = (updatedEvents) => {
    localStorage.setItem("calendar-events", JSON.stringify(updatedEvents));
    setEvents(updatedEvents);
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    for (
      let i = 0;
      i < (startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1);
      i++
    ) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const formatDate = (date) => {
    return date.toISOString().split("T")[0];
  };

  const getEventsForDate = (date) => {
    const dateStr = formatDate(date);
    return events.filter((e) => e.date === dateStr);
  };

  const addEvent = () => {
    if (!newEvent.title.trim()) return;

    const event = {
      ...newEvent,
      id: Date.now().toString(),
      date: formatDate(selectedDate),
    };
    const updated = [...events, event];
    saveEvents(updated);
    setShowEventModal(false);
    setNewEvent({
      title: "",
      date: "",
      startTime: "09:00",
      endTime: "10:00",
      location: "",
      description: "",
      color: "#1a73e8",
    });
  };

  const deleteEvent = (eventId) => {
    const updated = events.filter((e) => e.id !== eventId);
    saveEvents(updated);
    setSelectedEvent(null);
  };

  const monthNames = [
    "Styczeń",
    "Luty",
    "Marzec",
    "Kwiecień",
    "Maj",
    "Czerwiec",
    "Lipiec",
    "Sierpień",
    "Wrzesień",
    "Październik",
    "Listopad",
    "Grudzień",
  ];
  const dayNames = ["Pn", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"];

  const days = getDaysInMonth(currentDate);

  return (
    <div className="flex flex-col h-screen bg-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-medium text-gray-900">Kalendarz</h1>
          </div>
          <button
            onClick={() => setShowEventModal(true)}
            className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() =>
                setCurrentDate(
                  new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth() - 1,
                  ),
                )
              }
              className="p-2 hover:bg-gray-100 rounded-full">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-lg font-medium min-w-[180px] text-center">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </span>
            <button
              onClick={() =>
                setCurrentDate(
                  new Date(
                    currentDate.getFullYear(),
                    currentDate.getMonth() + 1,
                  ),
                )
              }
              className="p-2 hover:bg-gray-100 rounded-full">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-4 py-2 text-sm text-blue-600 hover:bg-blue-50 rounded">
            Dzisiaj
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="flex-1 overflow-auto p-4">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {dayNames.map((day) => (
            <div
              key={day}
              className="text-center text-sm font-medium text-gray-600 py-2">
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {days.map((day, idx) => {
            if (!day)
              return <div key={`empty-${idx}`} className="aspect-square" />;

            const isToday = formatDate(day) === formatDate(new Date());
            const isSelected = formatDate(day) === formatDate(selectedDate);
            const dayEvents = getEventsForDate(day);

            return (
              <div
                key={idx}
                onClick={() => setSelectedDate(day)}
                className={`aspect-square border rounded-lg p-2 cursor-pointer transition-all
                  ${isSelected ? "bg-blue-50 border-blue-500" : "border-gray-200 hover:bg-gray-50"}
                  ${isToday ? "border-blue-400 border-2" : ""}`}>
                <div
                  className={`text-sm font-medium mb-1
                  ${isToday ? "text-blue-600" : "text-gray-900"}`}>
                  {day.getDate()}
                </div>
                <div className="space-y-1">
                  {dayEvents.slice(0, 2).map((event) => (
                    <div
                      key={event.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedEvent(event);
                      }}
                      className="text-xs px-1 py-0.5 rounded truncate"
                      style={{
                        backgroundColor: event.color + "20",
                        color: event.color,
                      }}>
                      {event.title}
                    </div>
                  ))}
                  {dayEvents.length > 2 && (
                    <div className="text-xs text-gray-500 px-1">
                      +{dayEvents.length - 2} więcej
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Event List for Selected Date */}
      {selectedDate && (
        <div className="border-t border-gray-200 p-4 max-h-64 overflow-auto bg-gray-50">
          <h3 className="font-medium mb-2">
            {selectedDate.toLocaleDateString("pl-PL", {
              weekday: "long",
              day: "numeric",
              month: "long",
            })}
          </h3>
          {getEventsForDate(selectedDate).length === 0 ? (
            <p className="text-gray-500 text-sm">Brak wydarzeń</p>
          ) : (
            <div className="space-y-2">
              {getEventsForDate(selectedDate).map((event) => (
                <div
                  key={event.id}
                  onClick={() => setSelectedEvent(event)}
                  className="bg-white p-3 rounded-lg border border-gray-200 cursor-pointer hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-2">
                    <div
                      className="w-1 h-12 rounded"
                      style={{ backgroundColor: event.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 truncate">
                        {event.title}
                      </div>
                      <div className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3" />
                        {event.startTime} - {event.endTime}
                      </div>
                      {event.location && (
                        <div className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                          <MapPin className="w-3 h-3" />
                          {event.location}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add Event Modal */}
      {showEventModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-medium">Nowe wydarzenie</h2>
              <button
                onClick={() => setShowEventModal(false)}
                className="p-1 hover:bg-gray-100 rounded">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              <input
                type="text"
                placeholder="Dodaj tytuł"
                value={newEvent.title}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, title: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">
                    Początek
                  </label>
                  <input
                    type="time"
                    value={newEvent.startTime}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, startTime: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-600 mb-1 block">
                    Koniec
                  </label>
                  <input
                    type="time"
                    value={newEvent.endTime}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, endTime: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <input
                type="text"
                placeholder="Lokalizacja"
                value={newEvent.location}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, location: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <textarea
                placeholder="Opis"
                value={newEvent.description}
                onChange={(e) =>
                  setNewEvent({ ...newEvent, description: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows="3"
              />

              <div>
                <label className="text-sm text-gray-600 mb-2 block">
                  Kolor
                </label>
                <div className="flex gap-2">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      onClick={() =>
                        setNewEvent({ ...newEvent, color: color.value })
                      }
                      className={`w-8 h-8 rounded-full ${newEvent.color === color.value ? "ring-2 ring-offset-2 ring-gray-400" : ""}`}
                      style={{ backgroundColor: color.value }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-gray-200 flex justify-end gap-2">
              <button
                onClick={() => setShowEventModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">
                Anuluj
              </button>
              <button
                onClick={addEvent}
                disabled={!newEvent.title}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2">
                <Check className="w-4 h-4" />
                Zapisz
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Event Details Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div
              className="p-4 border-b border-gray-200"
              style={{ backgroundColor: selectedEvent.color + "10" }}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-xl font-medium text-gray-900">
                    {selectedEvent.title}
                  </h2>
                  <div className="text-sm text-gray-600 mt-2 flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {selectedEvent.startTime} - {selectedEvent.endTime}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedEvent(null)}
                  className="p-1 hover:bg-gray-100 rounded">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-4 space-y-3">
              {selectedEvent.location && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                  <span className="text-gray-700">
                    {selectedEvent.location}
                  </span>
                </div>
              )}

              {selectedEvent.description && (
                <div className="text-gray-700 pt-2 border-t border-gray-200">
                  {selectedEvent.description}
                </div>
              )}
            </div>

            <div className="p-4 border-t border-gray-200 flex justify-between">
              <button
                onClick={() => deleteEvent(selectedEvent.id)}
                className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg flex items-center gap-2">
                <Trash2 className="w-4 h-4" />
                Usuń
              </button>
              <button
                onClick={() => setSelectedEvent(null)}
                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                Zamknij
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarApp;
