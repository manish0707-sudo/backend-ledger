require("dotenv").config({ quiet: true })

const PORT = process.env.PORT || 3000

function validateEnv() {
    const requiredVariables = [ "MONGO_URI", "JWT_SECRET" ]
    const missingVariables = requiredVariables.filter((key) => !process.env[ key ])

    if (missingVariables.length > 0) {
        throw new Error(`Missing required environment variables: ${missingVariables.join(", ")}`)
    }
}

async function startServer() {
    validateEnv()

    const app = require("./src/app")
    const connectToDB = require("./src/config/db")

    await connectToDB()

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
}

startServer().catch((error) => {
    console.error("Failed to start server:", error.message)
    process.exit(1)
})
