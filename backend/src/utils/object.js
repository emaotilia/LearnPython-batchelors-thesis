export const sortByKeys = (object) => {
    const ordered = {};
    Object.keys(object).sort().forEach((key) => {
        ordered[key] = object[key];
    });
    return ordered;
};