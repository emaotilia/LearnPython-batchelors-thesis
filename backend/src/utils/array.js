export const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

export function removeDuplicatesByFields(array, fields) {
    return array.filter((item, index, self) =>
        index === self.findIndex((t) =>
            fields.every((field) => {
                if (field !== "date") {
                    return t[field] === item[field];
                } else {
                    const date1 = new Date(item[field]);
                    const date2 = new Date(t[field]);
                    return (
                        date1.getFullYear() === date2.getFullYear() &&
                        date1.getMonth() === date2.getMonth() &&
                        date1.getDate() === date2.getDate()
                    );
                }
            })
        )
    );
}