import _ from "lodash";

function isArray (value: unknown): value is unknown[]
{
    return _.isArray(value);
}

function toArray<T> (value: Iterable<T>): T[]
{
    return _.toArray<T>(value as any);
}

export {
    isArray,
    toArray,
};
