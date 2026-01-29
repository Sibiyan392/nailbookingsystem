// Initialize Firebase services
const db = firebase.firestore();
const storage = firebase.storage();

// Show/hide form
document.getElementById('add-service-button').addEventListener('click', function() {
    document.getElementById('add-service-form').style.display = 'block';
    console.log('Add New Service button clicked');  // Debugging line
});

// Handle form submission
document.getElementById('submit-service').addEventListener('click', async function() {
    const serviceName = document.getElementById('service-name').value;
    const servicePrice = document.getElementById('service-price').value;
    const serviceImage = document.getElementById('service-image').files[0];

    if (serviceName && servicePrice && serviceImage) {
        try {
            // Upload image to Firebase Storage
            const storageRef = storage.ref('service-images/' + serviceImage.name);
            await storageRef.put(serviceImage);
            const imageUrl = await storageRef.getDownloadURL();

            // Save service data to Firestore
            await db.collection('services').add({
                name: serviceName,
                price: servicePrice,
                imageUrl: imageUrl
            });

            alert('Service added successfully!');
            document.getElementById('add-service-form').reset();
            document.getElementById('add-service-form').style.display = 'none';
            displayServices();
        } catch (error) {
            console.error('Error adding service:', error);
            alert('Failed to add service. Please try again.');
        }
    } else {
        alert('Please fill in all fields and select an image.');
    }
});

// Function to display services with delete option
async function displayServices() {
    const servicesList = document.getElementById('services-list');
    servicesList.innerHTML = '';

    // Fetch services from Firestore
    const querySnapshot = await db.collection('services').get();

    querySnapshot.forEach((doc) => {
        const service = doc.data();
        const listItem = document.createElement('li');
        listItem.innerHTML = `
            <h2>${service.name}</h2>
            <p>Price: ${service.price}</p>
            <img src="${service.imageUrl}" alt="${service.name}" style="width: 100px; height: auto;">
            <button data-id="${doc.id}" class="delete-service-button">Delete</button>
        `;
        servicesList.appendChild(listItem);
    });

    // Add delete functionality to buttons
    document.querySelectorAll('.delete-service-button').forEach(button => {
        button.addEventListener('click', async function() {
            const serviceId = button.getAttribute('data-id');

            try {
                // Delete service from Firestore
                await db.collection('services').doc(serviceId).delete();

                // Optionally, delete image from Firebase Storage
                const serviceDoc = await db.collection('services').doc(serviceId).get();
                const imageUrl = serviceDoc.data().imageUrl;
                const imageRef = storage.refFromURL(imageUrl);
                await imageRef.delete();

                alert('Service deleted successfully!');
                displayServices();
            } catch (error) {
                console.error('Error deleting service:', error);
                alert('Failed to delete service. Please try again.');
            }
        });
    });
}

// Call the function to display services on load
displayServices();
