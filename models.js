const mongoose = require('mongoose');
const { string, number } = require('zod');

const userSchema = new mongoose.Schema({
    username: string,
    email: string,
    password: string,
    role: string,
})

const showSchema = new mongoose.Schema({
    movieName: string,
    showTime: string,
    ticketPrice: number,
    availableTickets: number
})

const userModel = mongoose.model("User", userSchema);
const showModel = mongoose.model("Show", showSchema);
module.exports = {
    userModel,
    showModel

}