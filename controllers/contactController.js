
const showContact = (req, res) => {
    res.render("contact", {
        title: "SportZone - Contact Us",
        success: false
    });
};

const submitContact = (req, res) => {
    const { name, email, message } = req.body;

    console.log("New Contact Message:");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    res.render("contact", {
        title: "SportZone - Contact Us",
        success: true
    });
};

module.exports = {
    showContact,
    submitContact
};
