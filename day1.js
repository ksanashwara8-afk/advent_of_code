const input = require("./inputs");

const fuelOfModule = (n) => {
    const fuel = Math.floor(n / 3) - 2;
    return fuel <= 0 ? 0 : fuel + fuelOfModule(fuel);
};

const findFuel = ([...modules]) => {
    return modules.map(fuelOfModule).reduce((sum, fuel) => sum + fuel, 0);
};

console.log(findFuel(input.modules));
console.log(fuelOfModule(100756));
