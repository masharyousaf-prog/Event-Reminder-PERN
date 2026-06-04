import { AppDataSource } from "../config/data-source.js";

const eventRepository = AppDataSource.getRepository("Event")

export const getEvent = async (req, res) => {
    const events = await eventRepository.find({ where: { id: req.user.id } })
    if (!events) {
        return res.status(400).json({ message: "no event found for user" })
    }

    return res.json(events)
}

export const createEvent = async (req, res) => {
    const { title, description, reminderTime } = req.body
    if (!title || !reminderTime) {
        return res.status(400).json({ message: "title or time missing" })
    }

    const event = eventRepository.create({
        ...req.body,
        user: { id: req.user.id }
    })
    const fevent = await eventRepository.save(event)

    return res.status(201).json({ message: "event created", fevent })
}

export const updateEvent = async (req, res) => {
    const event = await eventRepository.findOne({ where: { id: req.params.id, user: { id: req.user.id } } })
    if (!event) {
        return res.status(400).json({ message: "no event found for user" })
    }

    const { title, description, reminderTime } = req.body
    if (title) event.title = title
    if (description) event.description = description
    if (reminderTime) event.reminderTime = reminderTime

    const fevent = await eventRepository.save(event)

    return res.json(fevent)
}

export const deleteEvent = async (req, res) => {
    const events = await eventRepository.delete({ id: req.params.id, user: { id: req.user.id } })
    if (!events) {
        return res.status(400).json({ message: "no event found for user" })
    }

    return res.json(events)
}