const input = require("./inputs");

const hasDouble = (no) => {
    for (let i = 0; i < no.length; i++) {
        let frequency = 1;

        while (i < no.length - 1 && no[i] === no[i + 1]) {
            frequency++;
            i++;
        }
        if (frequency === 2) {
            return true;
        }
    }
    return false;
};

const isIncreasing = (no) => {
    for (let j = 0; j < no.length - 1; j++) {
        if (no[j] > no[j + 1]) {
            return false;
        }
    }
    return true;
};

const findCombinations = ([min, max]) => {
    let count = 0;

    for (let i = min; i <= max; i++) {
        const no = String(i).split("");

        if (hasDouble(no) && isIncreasing(no)) {
            count++;
        }
    }
    return count;
};

const main = () => {
    console.log(findCombinations(input.range));
};

main();
