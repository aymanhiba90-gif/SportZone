
const showHome = (req, res) => {
    res.render("index", {
        title: "SportZone - Home"
    });
};

module.exports = {
    showHome
};
