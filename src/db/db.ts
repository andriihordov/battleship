import { Profile, Player, Players, UpdatePlayer, PublicProfile } from '../types/user';
import { GameStorage } from '../types/game';

const storage: GameStorage = {
  players: {},
};
const players = storage.players as Players;

export const db = {
  addPlayer: ({ id, ...profile }: Player): void => {
    players[id] = profile as Profile;
  },
  getPlayer: (id: string): PublicProfile | null => {
    if (players[id]) {
      const { password, ...publicProfile } = players[id];
      return publicProfile as PublicProfile;
    }
    return null;
  },
  updatePlayer: ({ id, ...profile }: UpdatePlayer): void => {
    players[id as Player['id']] = { ...players[id as Player['id']], ...profile };
  },
  removePlayer: (id: string): void => {
    delete players[id];
  },
  getAllPlayers: (): Player[] =>
    Object.entries(players).map(([id, value]) => ({
      ...value,
      id,
    })),
  checkPassword: (id: string, value: string) => players[id].password === value,
  clearStorage: () => {
    storage.players = {};
  },
};
