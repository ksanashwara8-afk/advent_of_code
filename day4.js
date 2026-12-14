const input = require("./inputs");

const findCombinations = ([min, max]) => {
    let count = 0;

    for (let i = min; i <= max; i++) {
        const no = String(i).split("");

        let hasDouble = false;
        let isIncreasing = true;

        for (let j = 0; j < no.length - 1; j++) {
            if (no[j] > no[j + 1]) {
                isIncreasing = false;
                break;
            }
            if (no[j] === no[j + 1]) {
                hasDouble = true;
            }
        }

        if (hasDouble && isIncreasing) {
            count++;
        }
    }

    return count;
};

const main = () => {
    console.log(findCombinations(input.range));
};

main();
