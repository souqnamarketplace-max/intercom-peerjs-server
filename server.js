const { PeerServer } = require('peer');

const port = process.env.PORT || 9000;

let peerServer;
try {
  peerServer = PeerServer({
    port,
    host: '0.0.0.0',
    path: '/peerjs',
    allow_discovery: false,
  });
} catch(e) {
  // Railway sets PORT, fall back to dual-stack if needed
  peerServer = PeerServer({
    port,
    path: '/peerjs',
    allow_discovery: false,
  });
}

peerServer.on('connection', (client) => {
  console.log(`[peerjs] connected: ${client.getId()}`);
});

peerServer.on('disconnect', (client) => {
  console.log(`[peerjs] disconnected: ${client.getId()}`);
});

console.log(`PeerJS server running on port ${port}`);

peerServer.on('connection', (client) => {
  console.log(`[peerjs] client connected: ${client.getId()}`);
});

peerServer.on('disconnect', (client) => {
  console.log(`[peerjs] client disconnected: ${client.getId()}`);
});

console.log(`PeerJS server running on port ${port}`);
