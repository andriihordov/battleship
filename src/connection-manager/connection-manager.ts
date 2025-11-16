import WebSocket from 'ws';

export class ConnectionManager {
  private wsToIds: Map<WebSocket, string> = new Map();
  private idsToWs: Map<string, WebSocket> = new Map();

  registerSocket(playerId: string = '', ws: WebSocket) {
    this.idsToWs.set(playerId, ws);
    this.wsToIds.set(ws, playerId);
  }

  changeSocket(playerId: string = '', ws: WebSocket) {
    const oldSocket = this.idsToWs.get(playerId);
    if (oldSocket && oldSocket !== ws) {
      try {
        oldSocket.close(4000, 'replaced by new socket!');
      } catch {}
      this.wsToIds.delete(oldSocket);
    }
    this.idsToWs.set(playerId, ws);
    this.wsToIds.set(ws, playerId);
  }

  removeSocket(ws: WebSocket) {
    const playerId = this.getPlayer(ws);
    if (!playerId) return;
    const activeSocket = this.getSocket(playerId);
    if (activeSocket === ws) this.idsToWs.delete(playerId);
    this.wsToIds.delete(ws);
  }
  getPlayer(ws: WebSocket) {
    return this.wsToIds.get(ws);
  }
  getSocket(playerId: string) {
    return this.idsToWs.get(playerId);
  }
  getAllSockets() {
    return Array.from(this.wsToIds.entries());
  }
  clearStorages() {
    this.idsToWs.clear();
    this.wsToIds.clear();
  }
}
