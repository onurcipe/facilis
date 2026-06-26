import _ from "lodash";

function clone<T> (value: T): T
{
    return _.cloneDeep(value);
}

export {
    clone,
};
