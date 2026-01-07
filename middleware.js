const jwt = require("jsonwebtoken");

function middleware(req, res, next) {
    const token = req.header.token;
    if (!token) {
        return res.status(401).json({ message: "Unauthorized" });
    }

    try {
        const userdata = jwt.verify(token, "secret");
        req.userId = userdata.userId;
        req.role = userdata.role;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Unauthorized" });
    }
}

module.exports = {
    middleware
}