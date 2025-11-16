import { ConnectionManager } from './connection-manager';
import WebSocket from 'ws';

describe('test for ConnectionManager', () => {
  const connectionManager = new ConnectionManager();
  let playerId: string;
  let socket: unknown;
  let close: jest.Mock;
  afterEach(() => {
    connectionManager.clearStorages();
    jest.restoreAllMocks();
  });
  beforeEach(() => {
    playerId = 'Alice123';
    close = jest.fn();
    socket = { socket: 1, close: close };
    jest.spyOn(connectionManager, 'registerSocket');
    jest.spyOn(connectionManager, 'getAllSockets');
    jest.spyOn(connectionManager, 'changeSocket');
    jest.spyOn(connectionManager, 'getPlayer');
    jest.spyOn(connectionManager, 'getSocket');
  });

  test('should register socket client', () => {
    connectionManager.registerSocket(playerId, socket as WebSocket);
    expect(connectionManager.getPlayer(socket as WebSocket)).toBe(playerId);
    expect(connectionManager.getSocket(playerId)).toBe(socket);
    expect(connectionManager.getAllSockets().length).toBe(1);
  });
  test('should return all socket clients', () => {
    connectionManager.registerSocket(playerId, socket as WebSocket);
    const allSockets = connectionManager.getAllSockets();
    expect(allSockets).toStrictEqual([{ socket: 1, close: close }]);
    expect(allSockets.length).toBe(1);
  });
  test('should change socket client', () => {
    const newSocket: unknown = { socket: 2 };
    connectionManager.registerSocket(playerId, socket as WebSocket);
    connectionManager.changeSocket(playerId, newSocket as WebSocket);
    expect(connectionManager.getSocket(playerId)).toBe(newSocket);
    expect(close).toHaveBeenCalledWith(4000, 'replaced by new socket!');
    expect(connectionManager.getPlayer(socket as WebSocket)).toBeUndefined();
    expect(connectionManager.getAllSockets().length).toBe(1);
  });
  test('should remove closed socket client', () => {
    const newSocket: unknown = { socket: 2 };
    connectionManager.registerSocket(playerId, socket as WebSocket);
    connectionManager.changeSocket(playerId, newSocket as WebSocket);
    (connectionManager.getPlayer as jest.Mock).mockReturnValue(playerId);
    (connectionManager.getSocket as jest.Mock).mockReturnValueOnce(socket);
    connectionManager.removeSocket(socket as WebSocket);
    expect(connectionManager.getPlayer).toHaveBeenLastCalledWith(socket);
    expect(connectionManager.getPlayer).toHaveLastReturnedWith(playerId);
    expect(connectionManager.getSocket(playerId)).toBeUndefined;
    expect(connectionManager.getPlayer(newSocket as WebSocket)).toBe(playerId);
  });
  test('should return playerId clients for socket', () => {
    connectionManager.registerSocket(playerId, socket as WebSocket);
    expect(connectionManager.getPlayer(socket as WebSocket)).toBe(playerId);
  });
  test('should return WebSocket for player', () => {
    connectionManager.registerSocket(playerId, socket as WebSocket);
    expect(connectionManager.getSocket(playerId)).toBe(socket);
  });
});
