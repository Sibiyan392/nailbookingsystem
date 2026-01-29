document.addEventListener('DOMContentLoaded', function() {
    const bookingForm = document.getElementById('booking-form');
    const dateInput = document.getElementById('date');
    const timesList = document.getElementById('times');

    // Function to display available time slots
    function displayAvailableTimes(date) {
        const availableTimes = JSON.parse(localStorage.getItem(date)) || [];
        timesList.innerHTML = '';
        availableTimes.forEach(({ time, notes }) => {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.innerHTML = `
                <label>
                    <input type="radio" name="time" value="${time}">
                    ${time} - ${notes}
                </label>
            `;
            timesList.appendChild(timeSlot);
        });
    }

    // Event listener for date input change
    dateInput.addEventListener('change', function() {
        const selectedDate = dateInput.value;
        displayAvailableTimes(selectedDate);
    });

    // Initial setup: hide time input and display available times for today
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    displayAvailableTimes(today);

    // Event listener for form submission
    bookingForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('date').value;
        const time = document.querySelector('input[name="time"]:checked')?.value;
        const service = document.getElementById('service').value;
        const notes = document.getElementById('notes').value;

        if (!time) {
            alert('Please select a time slot.');
            return;
        }

        // Save appointment details
        const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments.push({ date, time, name, email, phone, service, notes });
        localStorage.setItem('appointments', JSON.stringify(appointments));

        // Remove booked time from availability
        const availableTimes = JSON.parse(localStorage.getItem(date)) || [];
        const updatedTimes = availableTimes.filter(slot => slot.time !== time);
        localStorage.setItem(date, JSON.stringify(updatedTimes));
        
        alert('Appointment booked successfully!');
        displayAvailableTimes(date); // Update available times after booking
    });
});

