function showTafel() {
    let tafel = document.getElementById("tafelInput").value;

    //let teller = 1;
    let output = "";
    let uitkomst = 0;

    for (let teller = 1; teller < 21; teller++){
        uitkomst = teller * tafel;
        output += teller + " x " + tafel + " = " + uitkomst + "<br>";
    }
    document.getElementById("tafeloutput").innerHTML = output;
}


function vraag_maken() {
    const eersteGetal = Math.floor(Math.random() * 100) + 1;
    const tweedeGetal = Math.floor(Math.random() * 20) + 1;

    document.getElementById("vraagOutput").textContent = eersteGetal + " x " + tweedeGetal;
}

function checkAntwoord() {
    const vraag = document.getElementById("vraagOutput").textContent;
    const antwoord = document.getElementById("antwoordInput").value;
    const [getal1, getal2] = vraag.split(" x ");
    const correctAntwoord = getal1 * getal2;
    if (parseInt(antwoord) === correctAntwoord) {
        alert("Goed gedaan!");
    } else {
        alert("Helaas, probeer het opnieuw.");
    }
}