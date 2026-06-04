import {AppDataSource} from "../config/data-source.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const generateAccessToken = (user) => {
    return jwt.sign({
        id: user.id,
        name: user.name,
        email: user.email
    },
        process.env.JWT_SECRET,
        {
            expiresIn: "15m"
        }
    )
}

const generateRefreshToken = (user) => {
    return jwt.sign({
        id: user.id,
        name: user.name,
        email: user.email
    },
        process.env.JWT_REFRESH_SECRET,
        {
            expiresIn: "7d"
        }
    )
}


const userRepository = AppDataSource.getRepository("User")
const eventRepository = AppDataSource.getRepository("Event")

export const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password || password.length < 6) {
            return res.status(400).json({ message: "name, email or password missing or password less than 6 digits" })
        }

        const existinguser = await userRepository.findOneBy({ email })
        if (existinguser) {
            return res.status(400).json({ message: "email already registered" })
        }

        const hashpass = await bcrypt.hash(password, 10)

        const user = userRepository.create({
            name,
            email,
            password: hashpass
        })

        await userRepository.save(user)

        return res.status(201).json({
            message: "user created"
        })
    }
    catch (e) {
        return res.status(400).json({
            message: "register error",
            error: e.message

        })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await userRepository.findOneBy({ email })
        if (!user) {
            return res.status(400).json({ message: "user not found" })
        }
        const comp = await bcrypt.compare(password, user.password)

        if (!comp) {
            return res.status(400).json({ message: "wrong password" })
        }

        const accessToken = generateAccessToken(user)
        const refreshToken = generateRefreshToken(user)

        user.refreshToken = refreshToken

        const fuser = await userRepository.save(user)

        return res.status(200).json({
            token: accessToken,
            refreshToken,
            user: fuser
        })

    }
    catch (e) {
        return res.status(400).json({
            message: "login error",
            error: e.message
        })
    }
}
