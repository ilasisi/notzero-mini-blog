export const formatDate = (date) => {
    const formattedDate = new Date(date).toLocaleDateString("en-NG", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });

    return formattedDate;
};
