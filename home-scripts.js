// Initialize Firebase services
const db = firebase.firestore();
const storage = firebase.storage();

// Function to display services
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
        `;
        servicesList.appendChild(listItem);
    });
}

// Call the function to display services
displayServices();

