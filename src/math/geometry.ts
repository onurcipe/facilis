type Point2d =
    {
        readonly x: number;
        readonly y: number;
    };

function distance2d (a: Point2d, b: Point2d): number
{
    return Math.hypot(a.x - b.x, a.y - b.y);
}

function nearestIndex (target: Point2d, candidates: readonly Point2d[]): number
{
    let closestIndex: number = -1;
    let closestDistance: number = Infinity;

    for (let i: number = 0; i < candidates.length; i++)
    {
        const candidate: Point2d = candidates[i]!;

        const dx: number = target.x - candidate.x;
        const dy: number = target.y - candidate.y;
        const distance: number = dx * dx + dy * dy;

        if (distance < closestDistance)
        {
            closestDistance = distance;
            closestIndex = i;
        }
    }

    return closestIndex;
}

export {
    distance2d,
    nearestIndex,
};

export type {
    Point2d,
};
