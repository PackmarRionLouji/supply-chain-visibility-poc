const WebSocketService = require('./service');

async function websocketHandler(fastify) {
  fastify.get('/shipments/:id', { websocket: true }, (connection, req) => {
    const { id } = req.params;
    
    console.log(`WebSocket connected for shipment ${id}`);
    
    WebSocketService.addConnection(id, connection);

    connection.socket.on('message', (message) => {
      console.log('Received:', message.toString());
    });

    connection.socket.on('close', () => {
      console.log(`WebSocket disconnected for shipment ${id}`);
      WebSocketService.removeConnection(id, connection);
    });
  });
}

module.exports = websocketHandler;
