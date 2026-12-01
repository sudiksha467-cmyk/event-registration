document.getElementById("eventForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let eventName = document.getElementById("event").value;
    let date = document.getElementById("date").value;

    document.getElementById("message").innerHTML =
         "Registration successful! Welcome, " + name + "! Your event is on " + date;

    document.getElementById("eventForm").reset();
});