const repeatString = function(word, n) {
 let a = "";
 if (n < 0) return "ERROR";
 for (let i = 0; i < n; i++) {
   a += word;
 }
 return a;
};

// Do not edit below this line
module.exports = repeatString;
