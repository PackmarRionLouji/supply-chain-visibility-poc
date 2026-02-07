class WebSocketService {
  static connections = new Map();

  static addConnection(shipmentId, connection) {
    if (!this.connections.has(shipmentId)) {
      this.connections.set(shipmentId, new Set());
    }
    this.connections.get(shipmentId).add(connection);
  }

  static removeConnection(shipmentId, connection) {
    const shipmentConnections = this.connections.get(shipmentId);
    if (shipmentConnections) {
      shipmentConnections.delete(connection);
      if (shipmentConnections.size === 0) {
        this.connections.delete(shipmentId);
      }
    }
  }

  static async broadcastUpdate(shipmentId, data) {
    const shipmentConnections = this.connections.get(shipmentId);
    if (!shipmentConnections) return;

    const message = JSON.stringify(data);
    
    for (const connection of shipmentConnections) {
      try {
        connection.socket.send(message);
      } catch (error) {
        console.error('Error sending WebSocket message:', error);
        this.removeConnection(shipmentId, connection);
      }
    }
  }
}

module.exports = WebSocketService;
