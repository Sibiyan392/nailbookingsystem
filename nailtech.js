document.addEventListener('DOMContentLoaded', function() {
    const dateInput = document.getElementById('tech-date');
    const timesList = document.getElementById('tech-times');
    const saveButton = document.getElementById('save-times');
    const upcomingAppointmentsContainer = document.getElementById('upcoming-appointments');

    // Function to generate time slots from 6 AM to 9 PM
    function generateTimeSlots() {
        const times = [];
        for (let hour = 6; hour <= 21; hour++) {
            const hourString = hour < 10 ? `0${hour}` : `${hour}`;
            times.push(`${hourString}:00`);
        }
        return times;
    }

    // Function to display time slots
    function displayTimeSlots() {
        const times = generateTimeSlots();
        timesList.innerHTML = '';
        times.forEach(time => {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.innerHTML = `
                <label>
                    <input type="checkbox" value="${time}">
                    ${time}
                </label>
                <input type="text" placeholder="Notes" class="notes">
            `;
            timesList.appendChild(timeSlot);
        });
    }

    // Function to display upcoming appointments
    function displayUpcomingAppointments() {
        const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        upcomingAppointmentsContainer.innerHTML = '';
        if (appointments.length === 0) {
            upcomingAppointmentsContainer.innerHTML = '<p>No upcoming appointments.</p>';
            return;
        }
        appointments.forEach(appointment => {
            const appointmentDiv = document.createElement('div');
            appointmentDiv.className = 'appointment';
            appointmentDiv.innerHTML = `
                <p><strong>Date:</strong> ${appointment.date}</p>
                <p><strong>Time:</strong> ${appointment.time}</p>
                <p><strong>Name:</strong> ${appointment.name}</p>
                <p><strong>Email:</strong> ${appointment.email}</p>
                <p><strong>Phone:</strong> ${appointment.phone}</p>
                <p><strong>Service:</strong> ${appointment.service}</p>
                <p><strong>Notes:</strong> ${appointment.notes}</p>
            `;
            upcomingAppointmentsContainer.appendChild(appointmentDiv);
        });
    }

    // Event listener for date input change
    dateInput.addEventListener('change', function() {
        const selectedDate = dateInput.value;
        if (selectedDate) {
            displayTimeSlots();
        }
    });

    // Event listener for save button
    saveButton.addEventListener('click', function() {
        const selectedTimes = Array.from(document.querySelectorAll('.time-slot input[type="checkbox"]:checked')).map(slot => ({
            time: slot.value,
            notes: slot.closest('.time-slot').querySelector('.notes').value
        }));
        const selectedDate = dateInput.value;

        if (selectedDate && selectedTimes.length > 0) {
            localStorage.setItem(selectedDate, JSON.stringify(selectedTimes));
            alert('Available times saved successfully!');
        } else {
            alert('Please select a date and times.');
        }
    });

    displayTimeSlots(); // Initial display of time slots
    displayUpcomingAppointments(); // Display upcoming appointments on load
});


document.addEventListener('DOMContentLoaded', function() {
    const upcomingAppointmentsContainer = document.getElementById('appointments-container');

    // Function to display upcoming appointments with a button
    function displayUpcomingAppointments() {
        const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        upcomingAppointmentsContainer.innerHTML = '';
        if (appointments.length === 0) {
            upcomingAppointmentsContainer.innerHTML = '<p>No upcoming appointments.</p>';
            return;
        }
        appointments.forEach(appointment => {
            const appointmentDiv = document.createElement('div');
            appointmentDiv.className = 'appointment';

            // Create a button for the time slot
            const timeButton = document.createElement('button');
            timeButton.textContent = `Time: ${appointment.time}`;
            timeButton.className = 'appointment-button';
            
            // Create a div for customer details
            const detailsDiv = document.createElement('div');
            detailsDiv.className = 'appointment-details';
            detailsDiv.innerHTML = `
                <p><strong>Date:</strong> ${appointment.date}</p>
                <p><strong>Name:</strong> ${appointment.name}</p>
                <p><strong>Email:</strong> ${appointment.email}</p>
                <p><strong>Phone:</strong> ${appointment.phone}</p>
                <p><strong>Service:</strong> ${appointment.service}</p>
                <p><strong>Notes:</strong> ${appointment.notes}</p>
            `;
            detailsDiv.style.display = 'none'; // Hide details by default

            // Toggle visibility of customer details on button click
            timeButton.addEventListener('click', function() {
                detailsDiv.style.display = detailsDiv.style.display === 'none' ? 'block' : 'none';
            });

            appointmentDiv.appendChild(timeButton);
            appointmentDiv.appendChild(detailsDiv);
            upcomingAppointmentsContainer.appendChild(appointmentDiv);
        });
    }

    displayUpcomingAppointments(); // Display upcoming appointments on load
});

