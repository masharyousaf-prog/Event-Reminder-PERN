import { AppDataSource } from "./config/data-source.js"
import app from "./app.js"

const port = process.env.PORT || 3000


AppDataSource.initialize()
    .then(() => {
        console.log("DATABASE CONNECTED")
        app.listen(port, () => { console.log(`Server running on port ${port}`) })
        process.stdin.resume()

    })
    .catch(e => { console.error(e) })