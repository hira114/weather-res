// // const apiKey = "PASTE_YOUR_API_KEY_HERE";

// // async function getWeather() {

// // const city =
// // document.getElementById("cityInput").value;

// // if(city === "") return;

// // const url =
// // `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

// // try {

// // const response = await fetch(url);
// // const data = await response.json();

// // if(data.cod != 200){
// // alert("City not found");
// // return;
// // }

// // document.getElementById("weather").classList.remove("hidden");

// // document.getElementById("city").innerText =
// // data.name;

// // document.getElementById("temp").innerText =
// // Math.round(data.main.temp) + "°C";

// // document.getElementById("desc").innerText =
// // data.weather[0].main;

// // document.getElementById("humidity").innerText =
// // data.main.humidity + "%";

// // document.getElementById("wind").innerText =
// // data.wind.speed + " km/h";

// // const weather =
// // data.weather[0].main.toLowerCase();

// // const icon =
// // document.getElementById("weatherIcon");

// // if(weather.includes("cloud")){
// // icon.src =
// // "https://cdn-icons-png.flaticon.com/512/414/414825.png";
// // }
// // else if(weather.includes("rain")){
// // icon.src =
// // "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";
// // }
// // else if(weather.includes("clear")){
// // icon.src =
// // "https://cdn-icons-png.flaticon.com/512/869/869869.png";
// // }
// // else if(weather.includes("snow")){
// // icon.src =
// // "https://cdn-icons-png.flaticon.com/512/642/642102.png";
// // }
// // else{
// // icon.src =
// // "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";
// // }

// // }
// // catch(error){
// // alert("Something went wrong");
// // }

// // }

// // document
// // .getElementById("cityInput")
// // .addEventListener("keypress", function(e){

// // if(e.key === "Enter"){
// // getWeather();
// // }

// // });

// // =============================
// // PASTE YOUR API KEY HERE
// // =============================

// const apiKey = "a7f2bf8834c9ded42df01b808295aa63";


// // =============================
// // GET WEATHER FUNCTION
// // =============================

// async function getWeather() {

//     const city = document.getElementById("cityInput").value.trim();

//     if(city === ""){
//         alert("Please enter a city name");
//         return;
//     }

//     const url =
//     `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

//     try {

//         const response = await fetch(url);
//         const data = await response.json();

//         if(data.cod != 200){
//             alert("City not found");
//             return;
//         }

//         // City Name
//         document.querySelector(".right h2").innerHTML =
//         data.name;

//         // Temperature
//         document.querySelector(".temp").innerHTML =
//         Math.round(data.main.temp) + "°C";

//         // Weather Condition
//         document.querySelector(".condition").innerHTML =
//         data.weather[0].main;

//         // Feels Like
//         document.querySelector(".feel").innerHTML =
//         "Feels Like " +
//         Math.round(data.main.feels_like) +
//         "°C";

//         // Humidity
//         document.querySelectorAll(".box p")[0].innerHTML =
//         data.main.humidity + "%";

//         // Wind Speed
//         document.querySelectorAll(".box p")[1].innerHTML =
//         data.wind.speed + " km/h";

//         // Visibility
//         document.querySelectorAll(".box p")[2].innerHTML =
//         (data.visibility / 1000) + " km";

//         // Pressure
//         document.querySelectorAll(".box p")[3].innerHTML =
//         data.main.pressure + " hPa";

//         // Weather Icon Change

//         const icon =
//         document.querySelector(".weather-icon");

//         const weather =
//         data.weather[0].main.toLowerCase();

//         if(weather.includes("cloud")){

//             icon.src =
//             "https://cdn-icons-png.flaticon.com/512/1146/1146869.png";

//         }

//         else if(weather.includes("rain")){

//             icon.src =
//             "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";

//         }

//         else if(weather.includes("clear")){

//             icon.src =
//             "https://cdn-icons-png.flaticon.com/512/869/869869.png";

//         }

//         else if(weather.includes("snow")){

//             icon.src =
//             "https://cdn-icons-png.flaticon.com/512/642/642102.png";

//         }

//         else{

//             icon.src =
//             "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";

//         }

//     }

//     catch(error){

//         console.log(error);

//         alert("Something went wrong");

//     }

// }


// // =============================
// // ENTER KEY SEARCH
// // =============================

// document
// .getElementById("cityInput")
// .addEventListener("keypress", function(event){

//     if(event.key === "Enter"){

//         getWeather();

//     }

// });













const apiKey = "a7f2bf8834c9ded42df01b808295aa63";

async function getWeather(){

const city =
document.getElementById("cityInput").value.trim();

if(city===""){

alert("Enter City Name");

return;

}

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

try{

const response =
await fetch(url);

const data =
await response.json();

if(data.cod!=200){

alert("City Not Found");

return;

}

document.getElementById("cityName")
.innerHTML =
data.name + ", " +
data.sys.country;

document.getElementById("temperature")
.innerHTML =
Math.round(data.main.temp) + "°C";

document.getElementById("description")
.innerHTML =
data.weather[0].description;

document.getElementById("feelsLike")
.innerHTML =
"Feels Like " +
Math.round(data.main.feels_like)
+ "°C";

document.getElementById("humidity")
.innerHTML =
data.main.humidity + "%";

document.getElementById("wind")
.innerHTML =
data.wind.speed + " km/h";

document.getElementById("visibility")
.innerHTML =
(data.visibility/1000)
+ " km";

document.getElementById("pressure")
.innerHTML =
data.main.pressure
+ " hPa";

const weather =
data.weather[0].main.toLowerCase();

const icon =
document.getElementById("weatherIcon");

if(weather.includes("cloud")){

icon.className =
"fa-solid fa-cloud";

}

else if(weather.includes("rain")){

icon.className =
"fa-solid fa-cloud-rain";

}

else if(weather.includes("clear")){

icon.className =
"fa-solid fa-sun";

}

else if(weather.includes("snow")){

icon.className =
"fa-regular fa-snowflake";

}

else if(weather.includes("thunder")){

icon.className =
"fa-solid fa-bolt";

}

else{

icon.className =
"fa-solid fa-cloud";

}

}

catch(error){

console.log(error);

alert("Error Fetching Weather");

}

}

document
.getElementById("cityInput")
.addEventListener("keypress",function(e){

if(e.key==="Enter"){

getWeather();

}

});