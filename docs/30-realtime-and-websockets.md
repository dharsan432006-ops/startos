# Realtime and WebSockets

## Server-side Setup

File: `apps/api/src/index.ts`

### Socket.io Initialization

```typescript
const io = new Server(httpServer, {
  cors: { origin: process.env.NEXT_PUBLIC_APP_URL },
})
```

- Socket.io server attached to the Express HTTP server
- CORS origin from environment variable

### Connection Handler

```typescript
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id)

  socket.on('join-workspace', (workspaceId: string) => {
    socket.join(`workspace:${workspaceId}`)
  })

  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id)
  })
})
```

- Only handles `join-workspace` event
- No other events emitted or handled
- No socket authentication (no JWT verification on connection)
- No socket.io rooms or namespace setup
- No event emission from routes (e.g., analysis complete notification)

## Client-side

- No `socket.io-client` package in the web app's dependencies
- No WebSocket hook, context, or connection logic anywhere in the web frontend
- No realtime data in any page

## Assessment

The WebSocket infrastructure is started but completely unused. The Socket.io server accepts connections but the client never connects and no server-side events are emitted.
