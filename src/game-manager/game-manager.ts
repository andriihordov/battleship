import { Ship } from '../types/message';

export class GameManager {
  private games: { [key: string]: { [key: string]: { [key: string]: {} } } } = {};
  createGame(gameId: string) {
    this.games[gameId] = {};
  }
  setupPlayer({
    gameId,
    ships,
    indexPlayer,
  }: {
    gameId: string;
    ships: Ship[];
    indexPlayer: string;
  }) {
    this.games[gameId][indexPlayer] = {
      ships,
    };
  }

  getAllGames() {
    return Object.values(this.games);
  }
}
