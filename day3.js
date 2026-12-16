const input = require("./inputs");

const findPaths = (wire) => {
    const directionX = { R: 1, L: -1 };
    const directionY = { U: 1, D: -1 };
    const path = [];

    let x = 0;
    let y = 0;
    let steps = 0;

    for (const i of wire) {
        const direction = i[0];
        const distance = Number(i.slice(1));

        for (let i = 0; i < distance; i++) {
            if (directionX[direction]) {
                x += directionX[direction];
            }
            if (directionY[direction]) {
                y += directionY[direction];
            }
            steps++;
            path.push([x, y, steps]);
        }
    }

    return path;
};

const findIntersection = (pathWire1, pathWire2) => {
    const wireMap = new Map();
    const intersection = [];
    // for (const [x, y, steps1] of pathWire1) {
    //     for (const [a, b, steps2] of pathWire2) {
    //         if (x === a && y === b) intersection.push([x, y, steps1, steps2]);
    //     }
    // }

    for (const [x, y, steps] of pathWire1) {
        wireMap.set(`${x},${y}`, steps);
    }

    for (const [a, b, steps2] of pathWire2) {
        const key = `${a},${b}`;

        if (wireMap.has(key)) {
            const steps1 = wireMap.get(key);

            intersection.push([a, b, steps1, steps2]);
        }
    }
    return intersection;
};

const findClosest = ([...wire1], [...wire2]) => {
    const pathWire1 = findPaths(wire1);
    const pathWire2 = findPaths(wire2);

    const intersection = findIntersection(pathWire1, pathWire2);
    const steps = [];

    for (const i of intersection) {
        steps.push(i[2] + i[3]);
    }

    return Math.min(...steps);
};

const main = () => {
    // const a = ["R75", "D30", "R83", "U83", "L12", "D49", "R71", "U7", "L72"];
    // const b = ["U62", "R66", "U55", "R34", "D71", "R55", "D58", "R83"];
    // console.log(findClosest(a, b));

    console.log(findClosest(input.wire1, input.wire2));
};

main();
