// 🕓 JavaScript Date & Time

// 1. Custom Date Formatter
// Write a function that takes a Date object and returns a formatted string like:
// "Saturday, 9 August 2025".

// function formatDate(date) {
//     const days = [
//       "Sunday", "Monday", "Tuesday", "Wednesday",
//       "Thursday", "Friday", "Saturday"
//     ];
  
//     const months = [
//       "January", "February", "March", "April",
//       "May", "June", "July", "August",
//       "September", "October", "November", "December"
//     ];
  
//     const dayName = days[date.getDay()];
//     const dayNumber = date.getDate();
//     console.log(dayNumber)
//     const monthName = months[date.getMonth()];
//     const year = date.getFullYear();
  
//     return `${dayName}, ${dayNumber} ${monthName} ${year}`;
//   }
  
//   const date = new Date("2025-08-09");
//   console.log(formatDate(date));
  // Saturday, 9 August 2025
  



// 2. Elapsed Time in Minutes
// Given two timestamps, calculate how many minutes have passed between them.
// function getElapsedMinutes(startTime, endTime) {
//     const start = new Date(startTime);
//     const end = new Date(endTime);
  
//     const diffInMs = end - start;
//     const diffInMinutes = diffInMs / (1000 * 60);
  
//     return Math.floor(diffInMinutes);
//   }
  


// 3. Age Calculator from Full Birthdate
// Create a function that accepts a full birthdate (YYYY-MM-DD) and calculates the age in
// years, months, and days.
// function calculateAge(birthDateString) {
//     const today = new Date();
//     const birthDate = new Date(birthDateString);
  
//     let years = today.getFullYear() - birthDate.getFullYear();
//     let months = today.getMonth() - birthDate.getMonth();
//     let days = today.getDate() - birthDate.getDate();
  
//     // If days are negative, borrow days from previous month
//     if (days < 0) {
//       months--;
  
//       const previousMonth = new Date(
//         today.getFullYear(),
//         today.getMonth(),
//         0
//       ).getDate();
  
//       days += previousMonth;
//     }
  
//     // If months are negative, borrow months from previous year
//     if (months < 0) {
//       years--;
//       months += 12;
//     }
  
//     return { years, months, days };
//   }
  
//   const age = calculateAge("2000-08-09");
//   console.log(age);
  // { years: 24, months: 5, days: 7 }  // example output
  


// 4. Get First Day of Current Month
// Return the date of the first day of the current month.
// const today = new Date();
// const firstDayOfCurrentMonth = new Date(
//   today.getFullYear(),
//   today.getMonth(),
//   1
// );

// console.log(firstDayOfCurrentMonth);
// Example: Wed Jan 01 2026 00:00:00


// 5. Get Last Day of Current Month
// Write a function that returns the last date (e.g., 31, 30, or 28/29) of the current month.
// function getLastDayOfCurrentMonth() {
//     const today = new Date();
//     const lastDay = new Date(today.getFullYear(), today.getMonth() + 1, 0);
//     return lastDay;
//   }
  
//   console.log(getLastDayOfCurrentMonth());
  // Example output: Fri Jan 31 2026 00:00:00
  

// 6. Human-Friendly "Time Ago"
// Create a function that returns strings like:
// ○ "Just now"
// ○ "5 minutes ago"
// ○ "2 hours ago"
// ○ "1 day ago" based on a past timestamp.
// const now = new Date();
// const past = new Date("2026-01-16T18:30:00"); // replace with your timestamp

// const diffInSeconds = Math.floor((now - past) / 1000);

// let result = "";

// if (diffInSeconds < 60) {
//   result = "Just now";
// } else if (diffInSeconds < 3600) { // less than 1 hour
//   const minutes = Math.floor(diffInSeconds / 60);
//   if (minutes === 1) {
//     result = "1 minute ago";
//   } else {
//     result = minutes + " minutes ago";
//   }
// } else if (diffInSeconds < 86400) { // less than 1 day
//   const hours = Math.floor(diffInSeconds / 3600);
//   if (hours === 1) {
//     result = "1 hour ago";
//   } else {
//     result = hours + " hours ago";
//   }
// } else {
//   const days = Math.floor(diffInSeconds / 86400);
//   if (days === 1) {
//     result = "1 day ago";
//   } else {
//     result = days + " days ago";
//   }
// }

// console.log(result);



// 7. Countdown Timer
// Create a simple countdown function to a future date (e.g., New Year), showing days,
// hours, minutes, seconds remaining.

// const futureDate = new Date("2026-01-01T00:00:00"); // target date

// const now = new Date();
// let diffInSeconds = Math.floor((futureDate - now) / 1000);

// const days = Math.floor(diffInSeconds / 86400);
// diffInSeconds = diffInSeconds % 86400;

// const hours = Math.floor(diffInSeconds / 3600);
// diffInSeconds = diffInSeconds % 3600;

// const minutes = Math.floor(diffInSeconds / 60);
// const seconds = diffInSeconds % 60;

// console.log("Countdown:");
// console.log(days + " days");
// console.log(hours + " hours");
// console.log(minutes + " minutes");
// console.log(seconds + " seconds");



// 8. Time Difference in Hours and Minutes
// Given two dates, return the difference in hours and minutes, like: "3 hours 25
// minutes".
// const date1 = new Date("2026-01-16T14:30:00");
// const date2 = new Date("2026-01-16T18:55:00");

// // get difference in milliseconds
// let diffInMs = date2 - date1;

// // convert milliseconds to total minutes
// let totalMinutes = Math.floor(diffInMs / (1000 * 60));

// // calculate hours
// const hours = Math.floor(totalMinutes / 60);

// // calculate remaining minutes
// const minutes = totalMinutes % 60;

// console.log(hours + " hours " + minutes + " minutes");
// // Output: 4 hours 25 minutes



// 9. Check if Date is Weekend or Weekday
// Write a function that returns "Weekend" or "Weekday" based on a given date string.
// function checkDay(dateString) {
//     const date = new Date(dateString);
//     const day = date.getDay(); // 0 = Sunday, 6 = Saturday
  
//     if (day === 0 || day === 6) {
//       return "Weekend";
//     } else {
//       return "Weekday";
//     }
//   }
//   console.log(checkDay("2026-01-17")); // Saturday → Weekend
//   console.log(checkDay("2026-01-16")); // Friday → Weekday
    

// 10. Compare Birthdays
// Ask for two people’s birthdates and return who is older and by how many years/days.

// Ask for two birthdays
// const birth1 = prompt("Enter first birthday (YYYY-MM-DD):");
// const birth2 = prompt("Enter second birthday (YYYY-MM-DD):");

// const date1 = new Date(birth1);
// const date2 = new Date(birth2);

// // Determine who is older
// let older, younger;
// if (date1 < date2) {
//   older = date1;
//   younger = date2;
// } else {
//   older = date2;
//   younger = date1;
// }

// // Calculate difference in milliseconds
// let diffInMs = younger - older;

// // Convert to total days
// const totalDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

// // Calculate approximate years and remaining days
// const years = Math.floor(totalDays / 365);
// const days = totalDays % 365;

// console.log("The older person was born on: " + older.toDateString());
// console.log("The younger person was born on: " + younger.toDateString());
// console.log("Difference: " + years + " years and " + days + " days");






// 11. Recurring Alarm Checker
// Given a day and time (e.g., "Monday 08:00"), check if the current date/time matches
// that schedule.
// 12. Date Validator
// Write a function that checks whether a given date string is a valid date (e.g., using
// Date.parse() or new Date()).
// 13. Custom Relative Date Formatter
// Given a timestamp, format it as:
// ● "Today at 3:45 PM"
// ● "Yesterday at 11:00 AM"
// ● "4 days ago"
// depending on how recent it is.
// 14. Generate Dates for the Next 7 Days
// Return an array of dates (in DD-MM-YYYY format) for the next 7 days from today.
// 15. Time Slot Generator
// Create a function that generates available 30-minute time slots between 9 AM to 5 PM
// for a specific date.
// 16. Monthly Calendar Dates
// Return an array of all dates in the current month (e.g., ['01-08-2025',
// '02-08-2025', ...]).
// 17. Convert UTC Date to Local Time
// Given a UTC date string, convert it to local date/time format.
// 18. Measure Function Execution Time
// Use Date.now() to measure how long a loop/function takes to execute.

// 19. Format Date as ISO String Without Time
// Format the current date as YYYY-MM-DD (without time), using a custom formatter.
// 20. Get the Number of Days in Any Month
// Write a function that takes a month and year, and returns how many days are in that
// month (handle leap years too).