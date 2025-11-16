import { PlayerManager } from './player-manager';
import { getId } from '../utils/uuid';
import { db } from '../db/db';
import { getToken } from '../utils/get-token';
import { Namespace } from '../types/game';

jest.mock('../utils/uuid', () => ({
  getId: jest.fn(() => 'FakeId'),
}));
jest.mock('../utils/get-token', () => ({
  getToken: jest.fn(() => 'Alice-123456'),
}));
jest.mock('../db/db', () => ({
  db: {
    addPlayer: jest.fn(),
    getPlayer: jest.fn(),
  },
}));

describe('tests for PlayerManager', () => {
  const playerManager = new PlayerManager();
  const credentials = { name: 'Alice', password: '123456' };
  const wrongCredentials = { name: 'Alice', password: '32154' };
  afterEach(() => {
    jest.restoreAllMocks();
    playerManager.clearRegisteredPlayers();
  });
  test('should register player', () => {
    const result = playerManager.registerPlayer(JSON.stringify(credentials));
    expect(getId).toHaveBeenCalledWith('Alice', Namespace.players);
    expect(db.addPlayer).toHaveBeenCalledWith({ id: 'FakeId', name: 'Alice', password: '123456' });
    expect(getToken).toHaveBeenCalledWith(credentials.name, credentials.password);
    expect(result).toStrictEqual({
      status: 'registered',
      result: { name: 'Alice', index: 'FakeId', error: false, errorText: '' },
    });
  });
  test('should authorize registered player', () => {
    const playerCredentials = { name: 'Alice', password: '123456' };
    playerManager.registerPlayer(JSON.stringify(playerCredentials));
    const result = playerManager.authorizePlayer(
      JSON.stringify({ name: 'Alice', password: '123456' }),
    );
    expect(getToken).toHaveBeenCalledWith(playerCredentials.name, playerCredentials.password);
    expect(getToken).toHaveLastReturnedWith('Alice-123456');
    expect(result).toStrictEqual({
      status: 'authorized',
      result: {
        name: 'Alice',
        index: 'FakeId',
        error: false,
        errorText: '',
      },
    });
  });
  test('should not authorize registered player with wrong credentials', () => {
    const playerCredentials = { name: 'Alice', password: '123456' };
    playerManager.registerPlayer(JSON.stringify({ ...playerCredentials }));
    const mockGetToken = jest.fn(() => 'Alice-32154');
    const mockGetPlayer = jest.fn(() => ({
      name: 'Alice',
    }));
    (getToken as jest.Mock).mockImplementation(mockGetToken);
    (db.getPlayer as jest.Mock).mockImplementation(mockGetPlayer);
    const result = playerManager.authorizePlayer(JSON.stringify(wrongCredentials));
    expect(getToken).toHaveBeenCalledWith(wrongCredentials.name, wrongCredentials.password);
    expect(getToken).toHaveLastReturnedWith('Alice-32154');
    expect(db.getPlayer).toHaveBeenCalledWith('FakeId');
    expect(db.getPlayer).toHaveLastReturnedWith({ name: 'Alice' });
    expect(result).toStrictEqual({
      status: 'authorization failed',
      result: {
        name: 'Alice',
        index: 'FakeId',
        error: true,
        errorText: `Wrong password for ${playerCredentials.name}!`,
      },
    });
  });
});
