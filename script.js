// ===== 1. Terms and Conditions button (Home page) =====
const termsBtn = document.querySelector("#termsBtn");
const terms = document.querySelector("#terms");

if (termsBtn) {
    termsBtn.addEventListener("click", function () {
        terms.classList.toggle("hidden");

        if (terms.classList.contains("hidden")) {
            termsBtn.textContent = "Show Policies";
        } else {
            termsBtn.textContent = "Hide Policies";
        }
    });
}

// ===== 2. Weather API (Home page) =====
// Open-Meteo is a free weather API (no key needed).
// It helps clients pick a good day for an outdoor shoot in Philadelphia.
const weatherBtn = document.querySelector("#weatherBtn");
const weatherBox = document.querySelector("#weather");

if (weatherBtn) {
    weatherBtn.addEventListener("click", function () {
        weatherBox.textContent = "Loading...";

        const url = "https://api.open-meteo.com/v1/forecast?latitude=39.95&longitude=-75.16" +
            "&daily=temperature_2m_max,precipitation_probability_max" +
            "&temperature_unit=fahrenheit&timezone=America/New_York&forecast_days=3";

        fetch(url)
            .then(response => response.json())
            .then(data => {
                weatherBox.innerHTML = "";

                for (let i = 0; i < data.daily.time.length; i++) {
                    const day = data.daily.time[i];
                    const temp = data.daily.temperature_2m_max[i];
                    const rain = data.daily.precipitation_probability_max[i];

                    let advice = "Great day for an outdoor shoot!";
                    if (rain >= 50) {
                        advice = "Rain likely. Book an indoor shoot.";
                    }

                    const card = document.createElement("div");
                    card.classList.add("card");
                    card.innerHTML = "<h3>" + day + "</h3>" +
                        "<p>High: " + temp + "°F</p>" +
                        "<p>Chance of rain: " + rain + "%</p>" +
                        "<p>" + advice + "</p>";
                    weatherBox.appendChild(card);
                }
            })
            .catch(error => {
                weatherBox.textContent = "Could not load the weather. Try again later.";
                console.log(error);
            });
    });
}

// ===== 3. Contact form (Contact page) =====
const form = document.querySelector("#contactForm");
const message = document.querySelector("#message");

if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault(); // stop the page from reloading

        const name = document.querySelector("#name").value;
        const email = document.querySelector("#email").value;
        const yes = document.querySelector("#radio1").checked;

        if (name === "" || email === "") {
            message.textContent = "Please enter your name and email.";
        } else if (yes) {
            message.textContent = "Thanks, " + name + "! I will reach out to " + email + " soon.";
            form.reset();
        } else {
            message.textContent = "Thanks, " + name + "! I won't contact you.";
            form.reset();
        }
    });
}
