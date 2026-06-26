function sum (values: readonly number[]): number
{
    let total: number = 0;

    for (const value of values)
    {
        total += value;
    }

    return total;
}

function weightedSum (values: readonly number[], weights: readonly number[]): number
{
    let total: number = 0;

    for (let i: number = 0; i < values.length; i++)
    {
        total += values[i]! * (weights[i] ?? 0);
    }

    return total;
}

export {
    sum,
    weightedSum,
};
