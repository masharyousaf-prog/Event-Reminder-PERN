import jwt from "jsonwebtoken";
import {AppDataSource} from "../config/data-source.js";

export const authMiddleware = async (req, res, next) => {
    try {
        const auth = req.headers.authorization;
        if (!auth || !auth.startsWith("Bearer ")) {
            return res.status(401).json({ message: "unauthorized access" });
        }
        const token = auth.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const userRepository = AppDataSource.getRepository("User");
        const user = await userRepository.findOneBy({ id: decoded.id });
        if (!user || !user.refreshToken) {
            return res.status(401).json({ message: "user not found or token expired" });
        }

        req.user = decoded;
        return next();
    } catch (e) {
        return res.status(401).json({
            message: "auth error",
            error: e.message,
        });
    }
};

