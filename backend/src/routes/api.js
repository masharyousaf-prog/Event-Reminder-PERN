import express from "express"
import {authMiddleware} from "../middleware/authMiddleware.js"
import * as authController from "../controllers/authController.js"
import * as eventController from "../controllers/eventController.js"

const router = express.Router()
router.post("/auth/login", authController.login)
router.post("/auth/register", authController.register)

router.get("/events", authMiddleware, eventController.getEvent)
router.post("/events", authMiddleware, eventController.createEvent)
router.put("/events/:id", authMiddleware, eventController.updateEvent)
router.delete("/events/:id", authMiddleware, eventController.deleteEvent)

export default router