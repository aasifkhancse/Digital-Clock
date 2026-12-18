function updateClock() {
  
  const date = new Date();
  
  // DATE
  document.getElementById("date").textContent =
    String(date.getDate()).padStart(2, "0");
  
  document.getElementById("month").textContent =
    String(date.getMonth() + 1).padStart(2, "0");
  
  document.getElementById("year").textContent =
    date.getFullYear();
  
  // TIME (12-hour format)
  let hours = date.getHours();
  
  const period = hours >= 12 ? "pm" : "am";
  
  hours = hours % 12 || 12;
  
  document.getElementById("hour").textContent =
    String(hours).padStart(2, "0");
  
  document.getElementById("minute").textContent =
    String(date.getMinutes()).padStart(2, "0");
  
  document.getElementById("seconds").textContent =
    String(date.getSeconds()).padStart(2, "0");
  
  // DAY INDICATOR
  const days = [
    "sun", "mon", "tue", "wed",
    "thu", "fri", "sat"
  ];
  
  days.forEach(day => {
    document.getElementById(day).classList.remove("active");
  });
  
  document.getElementById(
    days[date.getDay()]
  ).classList.add("active");
  
  // AM / PM INDICATOR
  document.getElementById("am").classList.toggle(
    "active", period === "am"
  );
  
  document.getElementById("pm").classList.toggle(
    "active", period === "pm"
  );
}

// Initial update
updateClock();

// Update every second
setInterval(updateClock, 1000);