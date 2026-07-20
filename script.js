// ================= REGISTER =================

function register() {

    let fullname = document.getElementById("fullname").value.trim();
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirmPassword").value.trim();

    if (fullname === "" || username === "" || email === "" || password === "" || confirmPassword === "") {

        alert("Please fill all fields.");
        return;

    }

    if (password !== confirmPassword) {

        alert("Passwords do not match.");
        return;

    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let existing = users.find(user => user.username === username);

    if (existing) {

        alert("Username already exists.");
        return;

    }

    let newUser = {

        fullname: fullname,
        username: username,
        email: email,
        password: password

    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration Successful!");

    window.location.href = "login.html";

}

// ================= LOGIN =================

function login() {

    let username = document.getElementById("username").value.trim();
    let password = document.getElementById("password").value.trim();

    if (username === "" || password === "") {

        alert("Please enter Username and Password.");
        return;

    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(user =>
        user.username === username &&
        user.password === password
    );

    if (user) {

        localStorage.setItem("loggedInUser", JSON.stringify(user));

        alert("Login Successful!");

        window.location.href = "index.html";

    }

    else {

        alert("Invalid Username or Password.");

    }

}

// ================= CHECK LOGIN =================

function checkLogin() {

    let user = localStorage.getItem("loggedInUser");

    if (!user) {

        alert("Please login first.");

        window.location.href = "login.html";

    }

}

// ================= LOGOUT =================

function logout() {

    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully!");

    window.location.href = "login.html";

}

// ================= BUS DATA =================

const buses = [

{
    id:1,
    operator:"GoBus Express",
    from:"Delhi",
    to:"Jaipur",
    time:"08:00 AM",
    price:499
},

{
    id:2,
    operator:"Royal Travels",
    from:"Delhi",
    to:"Agra",
    time:"10:30 AM",
    price:399
},

{
    id:3,
    operator:"Orange Bus",
    from:"Mumbai",
    to:"Pune",
    time:"07:00 PM",
    price:599
},

{
    id:4,
    operator:"Express Line",
    from:"Lucknow",
    to:"Delhi",
    time:"06:00 AM",
    price:650
},

{
    id:5,
    operator:"GoBus Express",
    from:"Jaipur",
    to:"Delhi",
    time:"09:30 AM",
    price:450
},

{
    id:6,
    operator:"City Travels",
    from:"Delhi",
    to:"Lucknow",
    time:"09:00 PM",
    price:700
},

{
    id:7,
    operator:"Green Bus",
    from:"Pune",
    to:"Mumbai",
    time:"11:00 AM",
    price:550
}

];

// ================= SEARCH BUS =================

function searchBus() {

    let from = document.getElementById("from").value;

    let to = document.getElementById("to").value;

    let date = document.getElementById("travelDate").value;

    // Empty Validation

    if (from === "" || to === "" || date === "") {

        alert("Please select From, To and Travel Date.");

        return;

    }

    // Same City Validation

    if (from === to) {

        alert("From and To cities cannot be the same.");

        return;

    }

    let result = buses.filter(bus =>

        bus.from === from &&
        bus.to === to

    );

    let output = "";

    if (result.length === 0) {

        output = `

        <div class="col-12">

            <div class="alert alert-warning text-center">

                No buses available for this route.

            </div>

        </div>

        `;

    }

    else {

        result.forEach(bus => {

            output += `

            <div class="col-md-4 mb-4">

                <div class="card shadow h-100">

                    <div class="card-body">

                        <h4>${bus.operator}</h4>

                        <hr>

                        <p><strong>From:</strong> ${bus.from}</p>

                        <p><strong>To:</strong> ${bus.to}</p>

                        <p><strong>Departure:</strong> ${bus.time}</p>

                        <p><strong>Date:</strong> ${date}</p>

                        <h5 class="text-danger">

                            ₹${bus.price}

                        </h5>

                        <button
                            class="btn btn-danger w-100"
                            onclick="bookBus(${bus.id})">

                            Book Now

                        </button>

                    </div>

                </div>

            </div>

            `;

        });

    }

    document.getElementById("busContainer").innerHTML = output;

}

// ================= BOOK BUS =================

function bookBus(id) {

    let bus = buses.find(bus => bus.id === id);

    localStorage.setItem("selectedBus", JSON.stringify(bus));

    alert("Bus Booked Successfully!");

    // Later you can redirect to booking page
    // window.location.href = "booking.html";

}
// ================= BOOK BUS =================

function bookBus(id) {

    let bus = buses.find(bus => bus.id === id);

    if (!bus) {
        alert("Bus not found!");
        return;
    }

    // Selected travel date
    let date = document.getElementById("travelDate");

    let travelDate = "";

    if (date) {
        travelDate = date.value;
    }

    // Save date inside bus object
    bus.travelDate = travelDate;

    localStorage.setItem("selectedBus", JSON.stringify(bus));

    window.location.href = "ticket.html";

}


// ================= LOAD TICKET =================

function loadTicket() {

    let ticketDiv = document.getElementById("ticketDetails");

    if (!ticketDiv) return;

    let bus = JSON.parse(localStorage.getItem("selectedBus"));

    let user = JSON.parse(localStorage.getItem("loggedInUser"));

    if (!bus) {

        ticketDiv.innerHTML = `
            <div class="alert alert-danger">
                No Ticket Found.
            </div>
        `;

        return;

    }

    let passenger = "Guest";

    if (user) {

        passenger = user.fullname;

    }

    let ticketNo = "GB" + Math.floor(Math.random() * 900000 + 100000);

    let seat = "A" + Math.floor(Math.random() * 30 + 1);

    let busNumber = "DL-01-" + Math.floor(Math.random() * 9000 + 1000);

    ticketDiv.innerHTML = `

        <table class="table table-bordered">

            <tr>

                <th>Ticket Number</th>

                <td>${ticketNo}</td>

            </tr>

            <tr>

                <th>Passenger</th>

                <td>${passenger}</td>

            </tr>

            <tr>

                <th>Bus Operator</th>

                <td>${bus.operator}</td>

            </tr>

            <tr>

                <th>Bus Number</th>

                <td>${busNumber}</td>

            </tr>

            <tr>

                <th>From</th>

                <td>${bus.from}</td>

            </tr>

            <tr>

                <th>To</th>

                <td>${bus.to}</td>

            </tr>

            <tr>

                <th>Journey Date</th>

                <td>${bus.travelDate}</td>

            </tr>

            <tr>

                <th>Departure Time</th>

                <td>${bus.time}</td>

            </tr>

            <tr>

                <th>Seat Number</th>

                <td>${seat}</td>

            </tr>

            <tr>

                <th>Fare</th>

                <td>₹${bus.price}</td>

            </tr>

            <tr>

                <th>Payment</th>

                <td class="text-success">

                    Paid

                </td>

            </tr>

            <tr>

                <th>Status</th>

                <td class="text-success">

                    Confirmed

                </td>

            </tr>

        </table>

    `;

}


// ================= DOWNLOAD =================

function downloadTicket() {

    window.print();

}


// ================= CANCEL =================

function cancelTicket() {

    if (confirm("Are you sure you want to cancel this ticket?")) {

        localStorage.removeItem("selectedBus");

        alert("Ticket Cancelled Successfully");

        window.location.href = "index.html";

    }

}


// ================= AUTO LOAD =================

window.onload = function () {

    checkLogin();

    loadTicket();

};