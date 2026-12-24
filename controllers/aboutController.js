
const showAbout = (req, res) => {
    res.render("about", {
        title: "SportZone - About Us"
    });
};

module.exports = {
    showAbout
};
