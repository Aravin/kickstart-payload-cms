import express from 'express'
import cors from 'cors'
import payload from 'payload'
import { config as loadEnv } from 'dotenv'

loadEnv()

const app = express()

app.use(
  cors({
    origin: [process.env.PAYLOAD_PUBLIC_SERVER_URL || 'http://localhost:3000'],
    credentials: true,
  })
)

app.use(express.json())

const start = async () => {
  await payload.init({
    secret: process.env.PAYLOAD_SECRET || 'development-secret',
    express: app,
    onInit: () => {
      payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`)
    },
  })

  app.get('/', (_, res) => {
    res.redirect('/admin')
  })

  const port = Number(process.env.PORT) || 3001
  app.listen(port, () => {
    payload.logger.info(`Server started on http://localhost:${port}`)
  })
}

start()
