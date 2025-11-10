const {z} = require('zod');

const postSchema = z.object({
    userId : z.number().int().positive(),
    id : z.number().int().positive(),
    name : z.string().min(3, "Name must be 3 characters long atleast"),
    password : z.string().min(6, "Password must be atleast 6 characters long"),
});

module.exports = postSchema;