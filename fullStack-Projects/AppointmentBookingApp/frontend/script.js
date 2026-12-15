
const bookingForm = document.getElementById('bookingForm');
const usersList = document.getElementById('usersList');
const message = document.getElementById('message');

const API_URL = '/users';

// Register a user
bookingForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const userData = {
        username: document.getElementById('username').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim()
    };

    try {
        const response = await axios.post(API_URL, userData);

        message.textContent = response.data.message;
        message.style.color = 'green';

        bookingForm.reset();

        await fetchUsers();

    } catch (error) {
        message.textContent =
            error.response?.data?.message || 'Unable to register user';

        message.style.color = 'red';
    }
});

// Fetch and display all users
const fetchUsers = async () => {
    try {
        const response = await axios.get(API_URL);

        usersList.innerHTML = '';

        response.data.users.forEach(user => {
            const card = document.createElement('div');
            card.className = 'user-card';

            const details = document.createElement('div');

            const name = document.createElement('p');
            name.textContent = user.username;

            const email = document.createElement('p');
            email.textContent = user.email;

            const phone = document.createElement('p');
            phone.textContent = user.phone;

            details.append(name, email, phone);

            const deleteButton = document.createElement('button');
            deleteButton.textContent = 'Delete';

            deleteButton.addEventListener('click', () => {
                deleteUser(user.id);
            });

            card.append(details, deleteButton);
            usersList.appendChild(card);
        });

    } catch (error) {
        usersList.textContent = 'Unable to load users';
        console.error(error);
    }
};

// Delete a user
const deleteUser = async (id) => {
    try {
        const response = await axios.delete(`${API_URL}/${id}`);

        message.textContent = response.data.message;
        message.style.color = 'green';

        await fetchUsers();

    } catch (error) {
        message.textContent =
            error.response?.data?.message || 'Unable to delete user';

        message.style.color = 'red';
    }
};

// Load users when the page opens
fetchUsers();
