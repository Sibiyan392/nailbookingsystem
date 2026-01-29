const availabilityForm = document.getElementById('availability-form');
const availabilityList = document.getElementById('availability-list');
const appointmentsList = document.getElementById('appointments-list');

let availableTimes = {};
let upcomingAppointments = [
    { date: '2024-08-06', time: '10:00', client: 'Jane Doe', service: 'Manicure' },
    { date: '2024-08-07', time: '11:00', client: 'John Smith', service: 'Pedicure' }
];

// Function to display available times
function displayAvailability() {
    availabilityList.innerHTML = '<h3>Availability List</h3>';
    for (const [date, times] of Object.entries(availableTimes)) {
        times.forEach(time => {
            const timeItem = document.createElement('div');
            timeItem.className = 'time-item';
            timeItem.textContent = `${date} - ${time}`;
            availabilityList.appendChild(timeItem);
        });
    }
}

// Function to display upcoming appointments
function displayAppointments() {
    appointmentsList.innerHTML = '';
    upcomingAppointments.forEach(appointment => {
        const appointmentItem = document.createElement('div');
        appointmentItem.className = 'appointment-item';
        appointmentItem.textContent = `${appointment.date} - ${appointment.time} - ${appointment.client} - ${appointment.service}`;
        appointmentsList.appendChild(appointmentItem);
    });
}

// Event listener for adding availability
availabilityForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    if (!availableTimes[date]) {
        availableTimes[date] = [];
    }
    availableTimes[date].push(time);

    displayAvailability();
});

// Initial display
displayAvailability();
displayAppointments();
