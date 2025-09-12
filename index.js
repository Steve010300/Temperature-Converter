function convertToCelsius (Fahrenheit){
    let celcius = (Fahrenheit - 32) * (5/9);
    return Math.floor(celcius);
}



function describeTemperature (Fahrenheit){
    let celcius = convertToCelsius(Fahrenheit)
    
    if (celcius < 0) {
        return "very cold";
    } else if (celcius < 20) {
        return "cold";
    } else if (celcius < 30) {
        return "warm";
    } else if (celcius < 40) {
        return "hot";
    } else {
        return "very hot";
    }
}


let Fahrenheit = prompt("Provide temperature in Fahrenheit");
const tempDescription = describeTemperature(Fahrenheit);
const alertMessage = `temp in celcius: ${convertToCelsius(Fahrenheit)}. It feels ${tempDescription}`
alert (alertMessage)
