const convertToCelsius = function (tmp) {
  tmp = ((tmp - 32) * 5) / 9;
  return Math.round(tmp * 10) / 10;
};

const convertToFahrenheit = function (tmp) {
  tmp = (tmp * 9) / 5 + 32;
  return Math.round(tmp * 10) / 10;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit,
};
