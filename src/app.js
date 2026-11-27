const express = require("express")
const cookieParser = require("cookie-parser")

const authRouter = require("./routes/auth.routes")

const app = express()
app.use(cookieParser())


app.use(express.json()) // we use that so that we can read the data inside request.body because express is itself not capable;
app.use("/api/auth", authRouter)

module.exports = app