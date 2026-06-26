import {sum} from "./arithmetic.js";

function average (values: readonly number[]): number
{
    return sum(values) / values.length;
}

export {
    average,
};
