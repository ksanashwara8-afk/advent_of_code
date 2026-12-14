const input = require("./inputs");

const findPaths = (wire) => {
    const directionX = { R: 1, L: -1 };
    const directionY = { U: 1, D: -1 };
    const path = [];

    let x = 0;
    let y = 0;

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
            path.push([x, y]);
        }
    }
    return path;
};

const findIntersection = (pathWire1, pathWire2) => {
    const intersection = [];

    for (const [x, y] of pathWire1) {
        const found = pathWire2.some(([a, b]) => x === a && y === b);

        if (found) {
            intersection.push([x, y]);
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
        const x = Math.abs(i[0]);
        const y = Math.abs(i[1]);
        distance.push(x + y);
    }

    return Math.min(...distance);
};

const main = () => {
    const a = ["R75", "D30", "R83", "U83", "L12", "D49", "R71", "U7", "L72"];
    const b = ["U62", "R66", "U55", "R34", "D71", "R55", "D58", "R83"];
    // console.log(findClosest(a, b));

    console.log(findClosest(input.wire1, input.wire2));
};

main();
