// @deno-types="@types/express"
import express from 'express'
import { createServer } from 'node:http'
import { Server } from 'socket.io'

const app = express()
const server = createServer(app)
const io = new Server(server)

app.use(express.static('public'))

io.on('connection', (socket) => {
  console.log('a user connected')
  socket.on('disconnect', () => {
    console.log('user disconnected')
  })
})

const PORT = Deno.env.get('PORT') ?? 3000

server.listen(PORT, () => {
  console.log('server running at http://localhost:' + PORT)
})
