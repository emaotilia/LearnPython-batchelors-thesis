export const extractFirstNumber = (string) => {
    const match = string.match(/\d+/);
    return match ? parseInt(match[0]) : undefined;
}