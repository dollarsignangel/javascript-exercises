const repeatString = function (string, num) {
  if (num === 0) return '';
  if (num < 0) return 'ERROR';
  let tmpString = string;
  for (let i = 0; i < num - 1; i++) {
    string += tmpString;
  }
  return string;
};

// Do not edit below this line
module.exports = repeatString;
