import { User } from './user';
import { GameRoom } from './game';
type MessageType =
  | 'reg'
  | 'update_winners'
  | 'create_room'
  | 'add_user_to_room'
  | 'create_game'
  | 'update_room'
  | 'add_ships'
  | 'start_game'
  | 'attack'
  | 'random_attack'
  | 'turn'
  | 'finish';
export type RegistrationData = {
  name: string;
  index: string;
  error: boolean;
  errorText: string;
};
type WinnersData = {
  name: string;
  wins: number;
};
type RoomData = {
  indexRoom: string;
};
type GameData = {
  idGame: string;
  idPlayer: string;
};
type UpdateRoomData = {
  roomId: string;
  roomUsers: User[];
};
type ShipPosition = {
  x: number;
  y: number;
};
export type Ship = {
  position: ShipPosition;
  direction: boolean;
  length: number;
  type: 'small' | 'medium' | 'large' | 'huge';
};
interface ShipsData {
  gameId: string;
  ships: Ship[];
}
interface AddShipsData extends ShipsData {
  indexPlayer: string;
}
interface StartGameData extends ShipsData {
  currentPlayerIndex: string;
}
type RequestAttackData = {
  gameId: string;
  x: number;
  y: number;
  indexPlayer: string;
};
type ResponseAttackData = {
  position: ShipPosition;
  currentPlayer: string;
  status: 'miss' | 'killed' | 'shot';
};
type RandomAttackData = {
  gameId: string;
  indexPlayer: string;
};
type TurnData = {
  currentPlayer: string;
};
type FinishData = {
  winPlayer: string;
};
type MessageData =
  | WinnersData
  | RoomData
  | GameData
  | UpdateRoomData
  | AddShipsData
  | StartGameData
  | RequestAttackData
  | ResponseAttackData
  | RandomAttackData
  | TurnData
  | FinishData
  | RegistrationData
  | GameRoom[];
interface Message {
  type: MessageType;
  data: MessageData;
  id: number;
}
export interface RequestMessage extends Message {}
export interface ResponseMessage extends Message {}
