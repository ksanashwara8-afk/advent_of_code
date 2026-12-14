const input = require("./inputs");

const areOperandsValid = (length, ...addresses) => {
    for (const address of addresses) {
        if (address < 0 || address >= length) {
            return false;
        }
    }
    return true;
};

const halt = (machine) => ({ ...machine, isHalted: true });

const add = (machine) => {
    const { memory, ip } = machine;
    const [op1, op2, result] = memory.slice(ip + 1, ip + 4);

    if (!areOperandsValid(memory.length, op1, op2, result)) {
        return halt(machine);
    }

    memory[result] = memory[op1] + memory[op2];
    return { ...machine, ip: ip + 4 };
};

const mul = (machine) => {
    const { memory, ip } = machine;
    const [op1, op2, result] = memory.slice(ip + 1, ip + 4);

    if (!areOperandsValid(memory.length, op1, op2, result)) {
        return halt(machine);
    }

    memory[result] = memory[op1] * memory[op2];
    return { ...machine, ip: ip + 4 };
};

const execute = (machine) => {
    const instructions = {
        1: add,
        2: mul,
        99: halt,
    };
    const currentInstruction = machine.memory[machine.ip];

    return currentInstruction in instructions
        ? instructions[currentInstruction](machine)
        : halt(machine);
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
