function toFahrenheit(celsius) {
    let fahrenheit = (celsius * 9 / 5) + 32;
    return Number(fahrenheit.toFixed(2));
}

// Do not change the code below
const celsius = prompt("Enter Celsius:");
alert(toFahrenheit(Number(celsius)));
