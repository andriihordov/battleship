import { getId } from '../utils/uuid';
import { db } from '../db/db';
import { Namespace } from '../types/game';
import { getToken } from '../utils/get-token';
import { RegistrationData } from '../types/message';

const { addPlayer, getPlayer } = db;

export class PlayerManager {
  private registered: Map<string, string> = new Map();

  registerPlayer(data: string) {
    const { name, password } = JSON.parse(data);
    const playerId = getId(name, Namespace.players);
    const clientToken = getToken(name, password);
    this.registered.set(clientToken, playerId);
    addPlayer({ id: playerId, name, password });
    const result: RegistrationData = { name, index: playerId, error: false, errorText: '' };
    return {
      status: 'registered',
      result,
    };
  }
  authorizePlayer(data: string) {
    const { name, password } = JSON.parse(data);
    const currentToken = getToken(name, password);
    if (this.registered.has(currentToken)) {
      const playerId = this.registered.get(currentToken);
      if (playerId) {
        const result: RegistrationData = {
          name,
          index: playerId,
          error: false,
          errorText: '',
        };
        return {
          status: 'authorized',
          result,
        };
      }
    } else {
      const playerId = getId(name, Namespace.players);
      const playerInfo = getPlayer(playerId);
      if (playerInfo) {
        const result: RegistrationData = {
          ...playerInfo,
          index: playerId,
          error: true,
          errorText: `Wrong password for ${name}!`,
        };
        return {
          status: 'authorization failed',
          result,
        };
      }
    }
    return this.registerPlayer(data);
  }
  clearRegisteredPlayers() {
    this.registered.clear();
  }
}
