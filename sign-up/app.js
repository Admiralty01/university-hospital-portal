
document.addEventListener('DOMContentLoaded', function () {
	const roleSelect = document.getElementById('role');
	const userIdInput = document.getElementById('user-id');

	roleSelect.addEventListener('change', function () {
		if (roleSelect.value === 'staff') {
			const id = prompt('Enter your Staff ID:');
			if (id) userIdInput.value = id;
		} else if (roleSelect.value === 'student') {
			const id = prompt('Enter your Student ID:');
			if (id) userIdInput.value = id;
		}
	});
});


document.addEventListener('DOMContentLoaded', function () {
	const roleSelect = document.getElementById('role');
	const userIdInput = document.getElementById('user-id');

	roleSelect.addEventListener('change', function () {
		if (roleSelect.value === 'staff') {
			const id = prompt('Enter your Student ID:');
			if (id) userIdInput.value = id;
		} else if (roleSelect.value === 'student') {
			const id = prompt('Enter your Student ID:');
			if (id) userIdInput.value = id;
		}
	});
});
