const form = document.querySelector("#country-form");
const country = document.querySelector("#country");
const countryName = document.querySelector("#country-name");
const capital = document.querySelector("#capital");
const region = document.querySelector("#region");

// J1: Select the subregion and population elements
const subregion = document.querySelector("#subregion");
const population = document.querySelector("#population");
const currency = document.querySelector("#currency");

form.addEventListener("submit", function(event) {
    // J2: Prevent the default form submission
    event.preventDefault();

    // J3: Get the selected country code
    const selectedCountry = country.value;

    const url = "https://countries.dev/alpha/" + selectedCountry;
    countryName.textContent = "Loading...";

    // J4 + J5: Request the data and parse it as JSON
    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            countryName.textContent = data.name;

            capital.textContent = data.capital;         // J6
            region.textContent = data.region;           // J7
            subregion.textContent = data.subregion;     // J8
            population.textContent = data.population.toLocaleString(); // J9
            currency.textContent = data.currencies[0].name;            // J10
        })
        .catch(error => {
            console.error(error);
            countryName.textContent = "Unable to load country information.";
        });
});