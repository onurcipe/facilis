import _ from "lodash";

function isObject (value: unknown): value is Record<PropertyKey, unknown>
{
    return _.isPlainObject(value);
}

export {
    isObject,
};
