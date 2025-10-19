let myAPI = 'https://api.openweathermap.org/data/2.5/weather?q=Amman,Jordan&appid=6838ef3385ca9462286ba7bc467a6653&units=metric';

let tagCreator = tag => document.createElement(tag);

let container = tagCreator('div');
let loc = tagCreator('p');
let temp = tagCreator('div');
let tempname = tagCreator('div');
let tempvalue = tagCreator('div');
let infoSt = tagCreator('div');
document.body.appendChild(container);

// Body styles
document.body.style.background = 'linear-gradient(135deg, #c08ded, #8da9ed)';
document.body.style.minHeight = '100vh';
document.body.style.display = 'flex';
document.body.style.justifyContent = 'center';
document.body.style.alignItems = 'center';
document.body.style.margin = '0';
document.body.style.padding = '0';
document.body.style.fontFamily = 'Arial, sans-serif';

// Whole Card
container.style.display = 'flex';
container.style.flexDirection = 'column';
container.style.alignItems = 'center';
container.style.backgroundColor = '#ffffffff';
container.style.borderRadius = '30px';
container.style.boxShadow = '0 10px 30px #0000007c';
container.style.padding = '30px 20px';
container.style.margin = 'auto';
container.style.textAlign = 'center';
container.style.minWidth = '300px';
container.style.maxWidth = '90%';

// Main header
loc.textContent = 'Amman, Jordan';
loc.style.fontSize = '50px';
loc.style.fontWeight = 'bold';
container.appendChild(loc);

// Temperature Container
temp.id = 'temp';
temp.style.backgroundColor = '#f5f5f5';
temp.style.display = 'flex';
temp.style.flexDirection = 'column';
temp.style.alignItems = 'center';
temp.style.justifyContent = 'center';
temp.style.borderRadius = '10px';
temp.style.padding = '10px 25px';
temp.style.margin = '10px 0';
temp.style.minWidth = '140px';
container.appendChild(temp);

tempname.textContent = 'Temperature';
tempname.style.color = '#888888ff';
tempname.style.fontSize = '1rem';
temp.appendChild(tempname);

tempvalue.id = 'tempValue';
tempvalue.textContent = 'Unknown';
tempvalue.style.fontSize = '1.5rem';
tempvalue.style.fontWeight = '600';
tempvalue.style.color = '#333';
tempvalue.style.marginTop = '5px';
temp.appendChild(tempvalue);

// Info container structure
infoSt.style.display = 'grid';
infoSt.style.gridTemplateColumns = '1fr 1fr';
infoSt.style.gap = '15px';
infoSt.style.marginTop = '20px';
container.appendChild(infoSt);

// Create info boxes
function createInfo(name, valueId) {
    let inContainer = document.createElement('div');
    inContainer.style.background = '#f5f5f5';
    inContainer.style.padding = '15px 25px';
    inContainer.style.borderRadius = '10px';
    inContainer.style.flexDirection = 'column';
    inContainer.style.minWidth = '140px';

    let n = document.createElement('div');
    n.textContent = name;
    n.style.color = '#888888ff';
    inContainer.appendChild(n);

    let val = document.createElement('div');
    val.id = valueId;
    val.textContent = 'Unknown';
    val.style.fontSize = '25px';
    val.style.fontWeight = '600';
    val.style.marginTop = '5px';
    inContainer.appendChild(val);

    infoSt.appendChild(inContainer);
}

// Info boxes
createInfo('Feels Like', 'feels');
createInfo('Wind Speed', 'wind');
createInfo('Pressure', 'pressure');
createInfo('Humidity', 'humidity');

// Fetch data from API
function fetchWeather()
{
    fetch(myAPI)
    .then(res => res.json())
    .then(data => {
        tempvalue.textContent = `${Math.round(data.main.temp)}°C`;
        document.getElementById('humidity').textContent = data.main.humidity + '%';
        document.getElementById('wind').textContent = data.wind.speed + ' m/s';
        document.getElementById('pressure').textContent = data.main.pressure + ' hPa';
        document.getElementById('feels').textContent = Math.round(data.main.feels_like) + '°C';
    });
}

fetchWeather();