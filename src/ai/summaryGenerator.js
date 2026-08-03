exports.getSummary = (
    irrigation,
    fertilizer,
    spraying,
    disease
) => {

    return [
        irrigation,
        fertilizer,
        spraying,
        disease
    ].join(" ");

};