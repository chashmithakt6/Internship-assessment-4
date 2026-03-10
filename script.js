function scrollToSection(){
    document.getElementById("user").scrollIntoView();
}

let toggle = document.getElementById("modeToggle");
toggle.onclick = function(){
    document.body.classList.toggle("light-mode");
    if(document.body.classList.contains("light-mode")){
        toggle.textContent = "Dark Mode";
    }else{
        toggle.textContent = "Light Mode";
    }

}

function generateUser(){
    fetch("https://randomuser.me/api/")
    .then(res => res.json())
    .then(data => {
        let user = data.results[0];
        document.getElementById("userCard").innerHTML ='<img src="' + user.picture.large + '">' +'<p>Name: ' + user.name.first + ' ' + user.name.last + '</p>' +'<p>Email: ' + user.email + '</p>' +'<p>Country: ' + user.location.country + '</p>';
    })
}

function getWeather(){
    let city = document.getElementById("city").value;
    fetch("https://geocoding-api.open-meteo.com/v1/search?name=" + city)
    .then(res => res.json())
    .then(data => {
        if(!data.results){
            document.getElementById("weatherResult").innerHTML="City not found";
            return;
        }
        let lat = data.results[0].latitude;
        let lon = data.results[0].longitude;
        fetch("https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon + "&current_weather=true")
        .then(res => res.json())
        .then(weatherData => {
            let temp = weatherData.current_weather.temperature;
            let wind = weatherData.current_weather.windspeed;
            let code = weatherData.current_weather.weathercode;
            let condition = "";
            if(code === 0){
                condition = "Clear Sky";
            }
            else if(code === 1 || code === 2){
                condition = "Partly Cloudy";
            }
            else if(code === 3){
                condition = "Cloudy";
            }
            else if(code === 45 || code === 48){
                condition = "Fog";
            }
            else if(code >= 51 && code <= 67){
                condition = "Drizzle";
            }
            else if(code >= 71 && code <= 77){
                condition = "Snow";
            }
            else if(code >= 80 && code <= 82){
                condition = "Rain Showers";
            }
            else if(code >= 95){
                condition = "Thunderstorm";
            }
            else{
                condition = "Unknown Weather";
            }
            document.getElementById("weatherResult").style.display = "block";
            document.getElementById("weatherResult").innerHTML ='<h3><i class="fa-solid fa-location-dot"></i> ' + city + ' Weather</h3>' +'<p><i class="fa-solid fa-temperature-high"></i> Temperature: ' + temp + ' °C</p>' +'<p><i class="fa-solid fa-wind"></i> Wind Speed: ' + wind + ' km/h</p>' +'<p><i class="fa-solid fa-cloud"></i> Condition: ' + condition + '</p>';
        })
    })
}


function addTask(){
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();
    if(taskText === ""){
        alert("Please enter a task");
        return;
    }
    let li = document.createElement("li");
    li.textContent = taskText;



li.onclick = function(){
    li.classList.toggle("completed");
};



let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";
deleteBtn.style.marginLeft = "15px";

deleteBtn.onclick = function(){
    li.remove();
};



li.appendChild(deleteBtn);

document.getElementById("taskList").appendChild(li);

input.value="";
}



let searchInput = document.getElementById("searchInput");
searchInput.addEventListener("keyup", function(){
    let filter = searchInput.value.toLowerCase();
    let items = document.querySelectorAll("#productList li");
    items.forEach(item => {
        let text = item.textContent.toLowerCase();
        item.style.display = text.includes(filter) ? "block" : "none";
    })
});