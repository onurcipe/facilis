import {toArray} from "../data-type/array.js";

function randomInt (min: number, max: number): number
{
    const random: number = Math.random();

    return Math.floor(random * (max - min + 1)) + min;
}

function uniqueRandomInts (count: number, min: number, max: number): number[]
{
    const rangeSize: number = max - min + 1;
    const cappedCount: number = Math.min(count, rangeSize);

    const values: Set<number> = new Set<number>();

    while (values.size < cappedCount)
    {
        values.add(randomInt(min, max));
    }

    return toArray(values);
}

function sample<T> (array: readonly T[], count: number): T[]
{
    const available: T[] = toArray(array);
    const cappedCount: number = Math.min(count, available.length);

    const selected: T[] = [];

    for (let i: number = 0; i < cappedCount; i++)
    {
        const index: number = randomInt(0, available.length - 1);

        selected.push(available[index]!);
        available.splice(index, 1);
    }

    return selected;
}

export {
    randomInt,
    uniqueRandomInts,
    sample,
};
