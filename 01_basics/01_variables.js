const accountId=1233434;
let accountEmail="ameerkhan@gmail.com";
var accountPassword="12345"

accountCity="bareilly";

// accountId=2; not allowed

accountEmail="firdoush@gmail.com" // allowed

console.log(accountId);
console.log(accountEmail);

console.table([accountId,accountPassword,accountEmail,accountCity]);

/*
Prefer not to use var because of issues block scope and functional scope

*/