import WebSocket, { WebSocketServer } from 'ws';
import { PlayerManager } from '../player-manager/player-manager';
import { roomController } from '../lobby/room-controller';
import { ConnectionManager } from '../connection-manager/connection-manager';
import { messenger, Post } from '../messenger/messenger';
import { getId } from '../utils/uuid';
import { Namespace } from '../types/game';
import { GameManager } from '../game-manager/game-manager';

const connectionManager = new ConnectionManager();
const playerManager = new PlayerManager();
const gameManager = new GameManager();
export const webSocketServer = () => {
  const wss = new WebSocketServer({ port: 3000 });

  wss.on('connection', (ws: WebSocket) => {
    ws.on('message', (msg: string) => {
      const parsedMessage = messenger.parseMessage(msg);
      const { type, data } = parsedMessage;
      switch (type) {
        case 'reg': {
          const { status, result } = playerManager.authorizePlayer(data);
          if (status === 'registered') {
            connectionManager.registerSocket(result.index, ws);
          } else {
            connectionManager.changeSocket(result.index, ws);
          }
          messenger.sendMessageToOne(ws, { type, data: result, id: 0 });
          const messages = roomController.updateRooms(connectionManager.getAllSockets());
          messenger.sendMessageToAll(messages);
          break;
        }
        case 'create_room': {
          roomController.createRoom(connectionManager.getPlayer(ws));
          const messages = roomController.updateRooms(connectionManager.getAllSockets());
          messenger.sendMessageToAll(messages);
          break;
        }
        case 'add_user_to_room': {
          const { indexRoom } = JSON.parse(data);
          const room = roomController.addUserToRoom(indexRoom, connectionManager.getPlayer(ws)!)[0];
          const messages = roomController.updateRooms(connectionManager.getAllSockets());
          let gameData = '';
          room.roomUsers.forEach((player) => {
            const idGame = getId('game1', Namespace.games);
            const idPlayer = getId(player.name);
            gameData = idGame;
            messenger.sendMessageToOne(connectionManager.getSocket(player.index)!, {
              type: 'create_game',
              data: { idGame, idPlayer },
              id: 0,
            });
          });
          gameManager.createGame(gameData);
          messenger.sendMessageToAll(messages);
          break;
        }
        case 'add_ships': {
          const parsedData = JSON.parse(data);
          gameManager.setupPlayer(parsedData);
        }
        default: {
          break;
        }
      }
    });
    ws.on('close', () => {
      console.log(`User disconnected`);
      connectionManager.removeSocket(ws);
    });
  });
};
