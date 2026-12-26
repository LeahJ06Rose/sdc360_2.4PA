const config = require('./config');
const mongoose = require('mongoose');

module.expoorts = function() {
    const db = mongoose.connect(config.db);
    require("../app/models/user.server.model");
    return db;
};