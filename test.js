// let num = 0;
// const clockId = setInterval(() => {
//     num ++
//     if(num >= 5){
//         clearInterval(clockId)
//     }
//     console.log(num)
// },1000)

// Set the initial countdown value
let countdownValue = 10;

// Get the element to display the countdown
const countdownElement = document.getElementById('countDown');

// Update the countdown every 1 second
const intervalId = setInterval(function() {
    // Display the current countdown value
    countdownElement.textContent = countdownValue;

    // Decrease the countdown value by 1
    countdownValue--;

    // Check if the countdown has reached 0
    if (countdownValue < 0) {
        clearInterval(intervalId);  // Stop the countdown
        countdownElement.textContent = "Time's up!";
        console.log(countdownValue)
    }
}, 1000);  // Interval of 1 second (1000 milliseconds)