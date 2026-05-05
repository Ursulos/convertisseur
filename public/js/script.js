function convert() {
  const value = parseFloat(document.getElementById("inputValue").value);
  const type = document.getElementById("conversionType").value;
  let result = "";

  if (isNaN(value)) {
    result = "⚠️ Entre une valeur valide";
  } else {
    switch (type) {
      case "kmToMiles":
        result = (value * 0.621371).toFixed(2) + " miles";
        break;

      case "milesToKm":
        result = (value / 0.621371).toFixed(2) + " km";
        break;

      case "cToF":
        result = ((value * 9/5) + 32).toFixed(2) + " °F";
        break;

      case "fToC":
        result = ((value - 32) * 5/9).toFixed(2) + " °C";
        break;
    }
  }

  document.getElementById("result").textContent = "Résultat : " + result;
}