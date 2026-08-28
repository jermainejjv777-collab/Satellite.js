// Satellite Communication / Rescue System
// satellite.js

const SatelliteSystem = {

    // Current system status
    status: "READY",

    // Simulated satellite information
    satellite: {
        name: "RESCUE-SAT-01",
        status: "ONLINE",
        signal: "GOOD",
        latitude: 0,
        longitude: 0
    },

    // Start the satellite system
    start: function () {
        console.log("Satellite system started.");
        this.status = "ACTIVE";
        this.updateDisplay();
    },

    // Send a rescue signal
    sendRescueSignal: function () {
        console.log("RESCUE SIGNAL SENT");

        this.status = "RESCUE SIGNAL ACTIVE";

        alert(
            "RESCUE SIGNAL SENT\n\n" +
            "Satellite: " + this.satellite.name + "\n" +
            "Signal: " + this.satellite.signal
        );

        this.updateDisplay();
    },

    // Stop the rescue signal
    stopRescueSignal: function () {
        console.log("Rescue signal stopped.");

        this.status = "READY";

        alert("Rescue signal stopped.");

        this.updateDisplay();
    },

    // Update information shown on the webpage
    updateDisplay: function () {

        const statusElement = document.getElementById("system-status");

        if (statusElement) {
            statusElement.textContent = this.status;
        }
    }
};


// Start the system when the page loads
document.addEventListener("DOMContentLoaded", function () {

    console.log("RESCUE-SAT system loaded.");

    SatelliteSystem.start();

});
