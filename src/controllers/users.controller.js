import { User } from "../models/users.model.js";

export const createUser = async (req, res) => {
    const { fullName, email, password } = req.body;

    try {
        if (!fullName || !email || !password) {
            res.send({
                message: "All fields are required"
            })
        }
        const user = await User.create({
            fullName,
            email,
            password
        })

        if (user) {
            res.send({
                user: user,
                message: "User created successfully"
            })
        }



    } catch (error) {

        res.send({
            message: error.message
        })

    }

}