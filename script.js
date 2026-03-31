let rooms = [];

function addRoom() {
    let title = document.getElementById("title").value;
    let location = document.getElementById("location").value;
    let rent = document.getElementById("rent").value;

    let room = {
        title,
        location,
        rent,
        status: "Due"
    };

    rooms.push(room);
    displayRooms();
}

function toggleStatus(index) {
    rooms[index].status = rooms[index].status === "Paid" ? "Due" : "Paid";
    displayRooms();
}

function displayRooms() {
    let list = document.getElementById("roomList");
    list.innerHTML = "";

    rooms.forEach((room, index) => {
        list.innerHTML += `
            <div class="room">
                <h3>${room.title}</h3>
                <p>📍 ${room.location}</p>
                <p>💰 ₹${room.rent}</p>
                <p class="${room.status === 'Paid' ? 'paid' : 'due'}">
                    ${room.status}
                </p>
                <button onclick="toggleStatus(${index})">
                    Toggle Paid
                </button>
            </div>
        `;
    });
}