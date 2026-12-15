const inp = require("./inputs");

const isOperandValid = (length, address) => {
    if (address < 0 || address >= length) {
        return false;
    }
    return true;
};

const findvalues = (memory, opMode, op) => {
    if (opMode === 0) {
        return memory[op];
    }
    if (opMode === 1) {
        return op;
    }
};

const halt = (machine) => ({ ...machine, isHalted: true });

const add = (machine, op1Mode, op2Mode) => {
    const { memory, ip } = machine;

    const [op1, op2, result] = memory.slice(ip + 1, ip + 4);

    if (
        (op1Mode === 0 && !isOperandValid(memory.length, op1)) ||
        (op2Mode === 0 && !isOperandValid(memory.length, op2)) ||
        !isOperandValid(memory.length, result)
    ) {
        return halt(machine);
    }
    const first = findvalues(memory, op1Mode, op1);
    const second = findvalues(memory, op2Mode, op2);

    memory[result] = first + second;

    return { ...machine, ip: ip + 4 };
};

const mul = (machine, op1Mode, op2Mode) => {
    const { memory, ip } = machine;
    const [op1, op2, result] = memory.slice(ip + 1, ip + 4);

    if (
        (op1Mode === 0 && !isOperandValid(memory.length, op1)) ||
        (op2Mode === 0 && !isOperandValid(memory.length, op2)) ||
        !isOperandValid(memory.length, result)
    ) {
        return halt(machine);
    }
    const first = findvalues(memory, op1Mode, op1);
    const second = findvalues(memory, op2Mode, op2);

    memory[result] = first * second;

    return { ...machine, ip: ip + 4 };
};

const input = (machine, inputValue) => {
    const { memory, ip } = machine;
    const op1 = memory[ip + 1];

    if (!isOperandValid(memory.length, op1)) {
        return halt(machine);
    }
    memory[op1] = inputValue;

    return { ...machine, ip: ip + 2 };
};

const output = (machine, op1Mode) => {
    const { memory, ip } = machine;
    const op1 = memory[ip + 1];

    const first = findvalues(memory, op1Mode, op1);
    machine.outputs.push(first);

    return { ...machine, ip: ip + 2 };
};

const jumpIfTrue = (machine, op1Mode, op2Mode) => {
    const { memory, ip } = machine;
    const [op1, op2] = memory.slice(ip + 1, ip + 3);

    if (
        (op1Mode === 0 && !isOperandValid(memory.length, op1)) ||
        (op2Mode === 0 && !isOperandValid(memory.length, op2))
    ) {
        return halt(machine);
    }
    const first = findvalues(memory, op1Mode, op1);
    const second = findvalues(memory, op2Mode, op2);

    return first === 0
        ? { ...machine, ip: ip + 3 }
        : { ...machine, ip: second };
};

const jumpIfFalse = (machine, op1Mode, op2Mode) => {
    const { memory, ip } = machine;
    const [op1, op2] = memory.slice(ip + 1, ip + 3);

    if (
        (op1Mode === 0 && !isOperandValid(memory.length, op1)) ||
        (op2Mode === 0 && !isOperandValid(memory.length, op2))
    ) {
        return halt(machine);
    }
    const first = findvalues(memory, op1Mode, op1);
    const second = findvalues(memory, op2Mode, op2);

    return first === 0
        ? { ...machine, ip: second }
        : { ...machine, ip: ip + 3 };
};

const lessThan = (machine, op1Mode, op2Mode) => {
    const { memory, ip } = machine;
    const [op1, op2, result] = memory.slice(ip + 1, ip + 4);

    if (
        (op1Mode === 0 && !isOperandValid(memory.length, op1)) ||
        (op2Mode === 0 && !isOperandValid(memory.length, op2)) ||
        !isOperandValid(memory.length, result)
    ) {
        return halt(machine);
    }
    const first = findvalues(memory, op1Mode, op1);
    const second = findvalues(memory, op2Mode, op2);

    memory[result] = first < second ? 1 : 0;

    return { ...machine, ip: ip + 4 };
};

const equals = (machine, op1Mode, op2Mode) => {
    const { memory, ip } = machine;
    const [op1, op2, result] = memory.slice(ip + 1, ip + 4);

    if (
        (op1Mode === 0 && !isOperandValid(memory.length, op1)) ||
        (op2Mode === 0 && !isOperandValid(memory.length, op2)) ||
        !isOperandValid(memory.length, result)
    ) {
        return halt(machine);
    }
    const first = findvalues(memory, op1Mode, op1);
    const second = findvalues(memory, op2Mode, op2);

    memory[result] = first === second ? 1 : 0;

    return { ...machine, ip: ip + 4 };
};

const execute = (machine, inputValue) => {
    const currentInstruction = machine.memory[machine.ip] % 100;

    const [op3Mode, op2Mode, op1Mode] = String(machine.memory[machine.ip])
        .padStart(5, "0")
        .slice(0, 3)
        .split("")
        .map(Number);

    const instructions = {
        1: () => add(machine, op1Mode, op2Mode),
        2: () => mul(machine, op1Mode, op2Mode),
        3: () => input(machine, inputValue),
        4: () => output(machine, op1Mode),
        5: () => jumpIfTrue(machine, op1Mode, op2Mode),
        6: () => jumpIfFalse(machine, op1Mode, op2Mode),
        7: () => lessThan(machine, op1Mode, op2Mode),
        8: () => equals(machine, op1Mode, op2Mode),
        99: () => halt(machine),
    };

    return currentInstruction in instructions
        ? instructions[currentInstruction]()
        : halt(machine);
};

const interpret = ([...inputProgram], inputValue) => {
    if (inputProgram.length === 0) {
        return [];
    }

    let machine = {
        memory: inputProgram,
        ip: 0,
        isHalted: false,
        outputs: [],
    };

    while (!machine.isHalted) {
        machine = execute(machine, inputValue);
    }
    return machine;
};

const main = () => {
    machine = interpret(inp.instr, 5);
    console.log(machine.outputs);
};

main();
