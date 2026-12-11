const RandomEenheid = document.getElementById("RandomEenheid");
const genereer_vraag = document.getElementById("genereeer_vraag");

const lengtes = ["mm", "cm", "dm", "m", "dam", "hm", "km"];
const opppervlaktes = ["mm²", "cm²", "dm²", "m²", "dam²", "hm²", "km²"];
const inhouden = ["mm³", "cm³", "dm³", "m³", "dam³", "hm³", "km³"];

const unitValuesLengte = {
    "mm": 1,
    "cm": 10,
    "dm": 100,
    "m":  1000,
    "dam":10000,
    "hm": 100000,
    "km": 1000000,
}

const unitValuesOpppervlakte =  {
    "mm²": 1,
    "cm²": 100,
    "dm²": 10000,
    "m²":  1000000,
    "dam²":100000000,
    "hm²": 10000000000,
    "km²": 1000000000000,
} 

const unitValuesInhouden = {
    "mm³": 1,
    "cm³": 1000,
    "dm³": 1000000,
    "m³":  1000000000,
    "dam³":1000000000000,
    "hm³": 1000000000000000,
    "km³": 1000000000000000000
}


function genereerVraag() {
    const select = document.getElementById("MetrischSelect");
    const RandomMetrischInvoer = document.getElementById("RandomMetrischInvoer");
    const RandomEenheid = document.getElementById("RandomEenheid");
    const Eenheid = document.getElementById("Eenheid");
    const eenheden = select.value === "lengte" ? lengtes : select.value === "oppervlakte" ? opppervlaktes : inhouden;
    const randomGetal = Math.floor(Math.random() * 100) + 1;
    const randomEenheidIndex = Math.floor(Math.random() * eenheden.length);
    const randomEenheid = eenheden[randomEenheidIndex];
    RandomMetrischInvoer.value = randomGetal;
    RandomEenheid.innerHTML = randomEenheid; 
    if (select.value === "Kies een eenheid") {
        alert("Kies een eenheid");
    }
}

function genereerEenheid() {
    const select = document.getElementById("MetrischSelect");
    const RandomMetrischInvoer = document.getElementById("RandomMetrischInvoer");
    const RandomEenheid = document.getElementById("RandomEenheid");
    const Eenheid = document.getElementById("Eenheid");
    const eenheden = select.value === "lengte" ? lengtes : select.value === "oppervlakte" ? opppervlaktes : inhouden;
    const randomGetal = Math.floor(Math.random() * 100) + 1;
    const randomEenheidIndex = Math.floor(Math.random() * eenheden.length);
    const randomEenheid = eenheden[randomEenheidIndex]; 
    Eenheid.innerHTML = randomEenheid;
}

function Check_Antwoord() {
    const select = document.getElementById("MetrischSelect");
    const RandomMetrischInvoer = document.getElementById("RandomMetrischInvoer");
    const MetrischAntwoord = document.getElementById("MetrischAntwoord");
    const Metrischoutput = document.getElementById("Metrischoutput");
    const RandomEenheid = document.getElementById("RandomEenheid");
    const Eenheid = document.getElementById("Eenheid");
    
    if (select.value === "lengte") {
        const inputValue = parseFloat(RandomMetrischInvoer.value);
        const inputUnit = RandomEenheid.innerHTML;
        const outputUnit = Eenheid.innerHTML;
        const convertedValue = (inputValue * unitValuesLengte[inputUnit]) / unitValuesLengte[outputUnit];
        if (MetrischAntwoord.value == convertedValue) {
            Metrischoutput.innerHTML = "Correct!";
        } else {
            Metrischoutput.innerHTML = "Fout!";
        }

    } else if (select.value === "oppervlakte") {
        const inputValue = parseFloat(RandomMetrischInvoer.value);
        const inputUnit = RandomEenheid.innerHTML;
        const outputUnit = Eenheid.innerHTML;
        const convertedValue = (inputValue * unitValuesOpppervlakte[inputUnit]) / unitValuesOpppervlakte[outputUnit];
        if (MetrischAntwoord.value == convertedValue) {
            Metrischoutput.innerHTML = "Correct!";
        } else {
            Metrischoutput.innerHTML = "Fout!";
        }

    } else if (select.value === "inhoud") {
        const inputValue = parseFloat(RandomMetrischInvoer.value);
        const inputUnit = RandomEenheid.innerHTML;
        const outputUnit = Eenheid.innerHTML;
        const convertedValue = (inputValue * unitValuesInhouden[inputUnit]) / unitValuesInhouden[outputUnit];
        if (MetrischAntwoord.value == convertedValue) {
            Metrischoutput.innerHTML = "Correct!";
        } else {
            Metrischoutput.innerHTML = "Fout!";
        }
    }
    }