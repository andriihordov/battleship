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
type Ship = {
  start: number;
  end: number;
};
export type GameInfo = {
  [key: string]: Game;
};
type Player = {
  idPlayer: string;
};
export type Game = {
  gameId: string;
  players: string[];
};
export enum Namespace {
  players = 'battleship:players',
  rooms = 'battleship:rooms',
  tokens = 'battleship:authorization:tokens',
  games = 'battleship:games',
}
