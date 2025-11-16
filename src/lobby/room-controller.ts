import { GameRoom } from '../types/game';
import { getId } from '../utils/uuid';
import { db } from '../db/db';
import { Namespace } from '../types/game';
import WebSocket from 'ws';
import { Post } from '../messenger/messenger';

const { getPlayer } = db;
const rooms: GameRoom[] = [];

export const roomController = {
  createRoom: (playerId: string = '') => {
    const roomsCount = rooms.length;
    const roomId = getId(`room-${roomsCount + 1}`, Namespace.rooms);
    const playerName = getPlayer(playerId)?.name;
    const gameRoom: GameRoom = {
      roomId,
      roomUsers: [
        {
          index: playerId,
          name: playerName as string,
        },
      ],
    };
    rooms.push(gameRoom);
  },
  getRooms: (playerId: string) =>
    rooms.filter((room) => !room.roomUsers.find((user) => user.index === playerId)),
  addUserToRoom: (indexRoom: string, playerId: string) => {
    const room = rooms.find((room) => room.roomId === indexRoom)!;
    const playerName = getPlayer(playerId)?.name!;
    room.roomUsers.push({ index: playerId, name: playerName });
    return rooms.splice(
      rooms.findIndex((r) => r === room),
      1,
    );
  },
  updateRooms: (players: [WebSocket, string][]): Post[] => {
    const gameRoomsLists: Post[] = [];
    players.reduce((acc, [socket, playerId]) => {
      const rooms = roomController.getRooms(playerId);
      const destination = socket;
      acc.push({ destination, msg: { type: 'update_room', data: rooms, id: 0 } });
      return acc;
    }, gameRoomsLists);
    return gameRoomsLists;
  },
};
