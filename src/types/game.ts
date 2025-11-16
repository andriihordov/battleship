import { User, Players } from './user';
export type GameStorage = {
  players: Players;
};
export type UserRoom = {
  roomId: string;
  available: boolean;
};
export type GameRoom = {
  roomId: string;
  roomUsers: User[];
};
export enum Namespace {
  players = 'battleship:players',
  rooms = 'battleship:rooms',
  tokens = 'battleship:authorization:tokens',
}
