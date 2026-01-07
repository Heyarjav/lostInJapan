const { z } = require('zod');
const signUpSchema = z.object({
    username: z.string(),
    email: z.email(),
    password: z.string().min(6),
})

const roleSchema = z.object({
    role: z.enum(["user", "admin"]).default("user")
})

const loginSchema = z.object({
    email: z.email(),
    password: z.string()
})

const showSchema = z.object({
    movieName: z.string(),
    showTime: z.string(),
    ticketPrice: z.number(),
    AvailableTickets: z.number()
})
module.exports = {
    signUpSchema,
    roleSchema,
    loginSchema,
    showSchema
}