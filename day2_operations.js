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

module.exports = {
    add,
    mul,
    halt,
};
