export const getCookieExpireDate = (props) => {
    const { days, weeks, months } = props;
    const currentDate = new Date();
    days && currentDate.setDate(currentDate.getDate() + days);
    weeks && currentDate.setDate(currentDate.getDate() + (weeks * 7));
    months && currentDate.setMonth(currentDate.getMonth() + months);
    return currentDate;
}

export const formatDate = (date) => {
    const d = new Date(date);

    const day = ('0' + d.getDate()).slice(-2);
    const month = ('0' + (d.getMonth() + 1)).slice(-2);
    const year = d.getFullYear();

    return `${day}/${month}/${year}`;
}