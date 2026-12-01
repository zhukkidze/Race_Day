let raceNumber = Math.floor(Math.random() * 1000);
console.log(raceNumber);

const registeredEarly = true;

const raceAgeGroup = 17;

if (registeredEarly) {
  raceNumber += 1000;
}

if (registeredEarly && raceAgeGroup > 18) {
  console.log(`You race will start at 9:30 and your race number is: ${raceNumber}.`);
}

else if (!registeredEarly && raceAgeGroup > 18) {
  console.log(`Your race will begin at 11:00 and your race number is: ${raceNumber}.`)
}

else if(raceAgeGroup < 18) {
  console.log(`Your race will start at 12:30 and your race number is: ${raceNumber}.`);
}

else {
  console.log(`Please, visit registration office for the age confirmation. Thank you.`);
}


