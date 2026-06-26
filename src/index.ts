// value/

// -- presence
export {isDefined, isPresent, isPopulated} from "./value/presence.js";

// -- clone
export {clone} from "./value/clone.js";

// data-type/

// -- boolean
export {isBoolean, toBoolean} from "./data-type/boolean.js";

// -- number
export {isNumber, toNumber} from "./data-type/number.js";

// -- string
export {isString, toString} from "./data-type/string.js";

// -- date
export {isDate, toDate, formatUtcDate, formatUtcTime} from "./data-type/date.js";

// -- object
export {isObject} from "./data-type/object.js";

// -- array
export {isArray, toArray} from "./data-type/array.js";

// math/

// -- arithmetic
export {sum, weightedSum} from "./math/arithmetic.js";

// -- statistics
export {average} from "./math/statistics.js";

// -- random
export {randomInt, uniqueRandomInts, sample} from "./math/random.js";

// -- geometry
export {distance2d, nearestIndex} from "./math/geometry.js";
export type {Point2d} from "./math/geometry.js";

// web/

// -- email
export {isEmail} from "./web/email.js";
