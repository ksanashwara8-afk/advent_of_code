const input = require("./inputs");
const operation = require("./day2_operations");

const execute = (machine) => {
    const instructions = {
        1: operation.add,
        2: operation.mul,
        99: operation.halt,
    };
    const currentInstruction = machine.memory[machine.ip];

    return currentInstruction in instructions
        ? instructions[currentInstruction](machine)
        : operation.halt(machine);
};

const interpret = ([...inputProgram]) => {
    if (inputProgram.length === 0) {
        return [];
    }

    let threshold = 1000;

    let machine = {
        memory: inputProgram,
        ip: 0,
        isHalted: false,
    };

    while (!machine.isHalted && threshold) {
        machine = execute(machine);
        threshold--;
    }
    return machine;
};

const main = (program) => {
    for (let i = 0; i < 100; i++) {
        for (let j = 0; j < 100; j++) {
            program[1] = i;
            program[2] = j;
            machine = interpret(program);
            if (machine.memory[0] === 19690720) console.log(machine.memory);
        }
    }
};

main(input.program);
