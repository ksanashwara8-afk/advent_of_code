const input = require("./inputs");

const areOperandsValid = (length, ...addresses) => {
    for (const address of addresses) {
        if (address < 0 || address >= length) {
            return false;
        }
    }
    return true;
};

const checkMode = (machine, op1Mode, op2Mode, op1, op2, result) => {
    const { memory } = machine;

    if (op1Mode === 0 && op2Mode === 0) {
        if (areOperandsValid(memory.length, op1, op2, result)) {
            return memory[op1] + memory[op2];
        }
    }
    if (op1Mode === 1 && op2Mode === 1) {
        return op1 + op2;
    }
    if (op1Mode === 0 && op2Mode === 1) {
        return memory[op1] + op2;
    }
    if (op1Mode === 1 && op2Mode === 0) {
        return op1 + memory[op2];
    }
};

const halt = (machine) => ({ ...machine, isHalted: true });

const add = (machine, op1Mode, op2Mode) => {
    const { memory, ip } = machine;

    const [op1, op2, result] = memory.slice(ip + 1, ip + 4);

    memory[result] = checkMode(machine, op1Mode, op2Mode, op1, op2, result);

    return { ...machine, ip: ip + 4 };
};

const mul = (machine, op1Mode, op2Mode) => {
    const { memory, ip } = machine;
    const [op1, op2, result] = memory.slice(ip + 1, ip + 4);

    memory[result] = checkMode(machine, op1Mode, op2Mode, op1, op2, result);

    return { ...machine, ip: ip + 4 };
};

const input3 = (machine, op1Mode, op2Mode, inputValue) => {
    const { memory, ip } = machine;
    const op1 = memory[ip + 1];

    if (op1Mode === 0) memory[op1] = inputValue;
    if (op1Mode === 1) memory[ip] = inputValue;

    return { ...machine, ip: ip + 2 };
};

const output = (machine, op1Mode) => {
    const { memory, ip } = machine;
    const op1 = memory[ip + 1];

    if (op1Mode === 0) {
        console.log(memory[op1]);
    }
    if (op1Mode === 1) {
        console.log(memory[ip]);
    }

    return { ...machine, ip: ip + 2 };
};

const execute = (machine, inputValue) => {
    const instructions = {
        1: add,
        2: mul,
        3: input3,
        4: output,
        99: halt,
    };

    const mode = Number(String(machine.memory[machine.ip]).slice(0, -2));

    const op1Mode = Number(String(mode)[mode.length - 1]);
    const op2Mode = Number(String(mode)[mode.length - 2]);

    const currentInstruction = Number(
        String(machine.memory[machine.ip]).slice(-2),
    );

    return currentInstruction in instructions
        ? instructions[currentInstruction](
              machine,
              op1Mode,
              op2Mode,
              inputValue,
          )
        : halt(machine);
};

const interpret = ([...inputProgram], inputValue) => {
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
        machine = execute(machine, inputValue);
        threshold--;
    }
    return machine;
};

const main = (program) => {
    machine = interpret(program, 1);
    console.log(machine.memory);
};

main(input.instr);
