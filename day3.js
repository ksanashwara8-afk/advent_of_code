const input = require("./inputs");

const findPaths = (wire) => {
    const directionX = { R: 1, L: -1 };
    const directionY = { U: 1, D: -1 };
    const path = [];

    let x = 0;
    let y = 0;

    for (const i of wire) {
        if (i[0] === "R" || i[0] === "L") {
            x += directionX[i[0]] * Number(i.slice(1));
        }
        if (i[0] === "U" || i[0] === "D") {
            y += directionY[i[0]] * Number(i.slice(1));
        }
        path.push([x, y]);
    }
    return path;
};

const findIntersection = (pathWire1, pathWire2) => {
    const intersection = [];

    for (const i of pathWire1) {
        for (const j of pathWire2) {
            if (i[0] === j[0] && i[1] === j[1]) {
                intersection.push(i);
            }
        }
    }

    return intersection;
};

const findClosest = ([...wire1], [...wire2]) => {
    const pathWire1 = findPaths(wire1);
    const pathWire2 = findPaths(wire2);

    const intersection = findIntersection(pathWire1, pathWire2);
    const distance = [];

    for (const i of intersection) {
        distance.push(i[0] + i[1]);
    }
    return Math.min(distance);
};

const main = () => {
    const a = ["R75", "D30", "R83", "U83", "L12", "D49", "R71", "U7", "L72"];
    const b = ["U62", "R66", "U55", "R34", "D71", "R55", "D58", "R83"];

    // console.log(findClosest(input.wire1, input.wire2));
    console.log(findClosest(a, b));
};

main();
