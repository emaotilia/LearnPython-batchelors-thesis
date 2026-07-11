export const fromUnderScoreToUpperCase = (string) => {
    let upperCaseString = string[0].toUpperCase();

    for (let i = 1; i < string.length; i++) {
        if (string[i] === '_') {
            upperCaseString += ' ' + string[i + 1].toUpperCase();
            i++;
        }
        else {
            upperCaseString += string[i];
        }
    }

    return upperCaseString;
}

export const split = (string, separator, index) => {
    const stringSplitted = string.split(separator);

    if (index >= 0) {
        return stringSplitted[index];
    }

    return stringSplitted[stringSplitted.length + index];
}

export const getStringBetweenQuotes = (string) => {
    const regex = /"([^"]*)"/;
    const match = string.match(regex);
    return match ? match[1] : undefined;
}