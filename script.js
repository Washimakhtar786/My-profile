document.getElementById("runBtn").addEventListener("click", () => {
  const output = document.getElementById("output");
  output.innerHTML = ""; 

  const profile = {
    name: "Washim Akhtar",
    age: 21,
    skills: ["HTML", "CSS", "JavaScript"],
    contact: {
      email: "Washimwdn@gmail.com",
      phone: "6268528753"
    }
  };

  output.innerHTML += "<strong>All Profile Properties:</strong><br>";

  // Typewriter effect for properties
  let delay = 0;
  for (let key in profile) {
    const value = profile[key];
    setTimeout(() => {
      if (typeof value === "object") {
        output.innerHTML += `${key}: ${JSON.stringify(value)}<br>`;
      } else {
        output.innerHTML += `${key}: ${value}<br>`;
      }
    }, delay);
    delay += 400; // delay for next property
  }
});

// 🌙 Theme toggle
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

// 🧹 Clear button
document.getElementById("clearBtn").addEventListener("click", () => {
  document.getElementById("output").innerHTML = "";
});
