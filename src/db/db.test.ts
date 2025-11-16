import { db } from './db';
import { getId } from '../utils/uuid';
import { Player, Profile, UpdatePlayer, PublicProfile } from '../types/user';

const {
  addPlayer,
  getPlayer,
  updatePlayer,
  removePlayer,
  getAllPlayers,
  clearStorage,
  checkPassword,
} = db;

describe('test for CRUD API of in-memory database', () => {
  let playerProfile: Profile;
  let update: UpdatePlayer;
  let updatedPlayer: UpdatePlayer;
  let player: Player;
  let publicPlayer: PublicProfile;
  const id = getId('Alice', 'battleship:players');

  beforeEach(() => {
    clearStorage();
    playerProfile = { name: 'Alice', password: '123456asddfg' };
    publicPlayer = { name: playerProfile.name };
    player = { ...playerProfile, id };
    update = {
      name: 'AliceK',
    };
    updatedPlayer = { id, ...update };
  });

  test('should create Player profile', () => {
    addPlayer(player);
    expect(getPlayer(id)).toStrictEqual(publicPlayer);
  });
  test('should not return Player profile for non-existed id', () => {
    expect(getPlayer('no-id')).toBeNull();
  });
  test('should return true if player password is correct', () => {
    expect(checkPassword(id, playerProfile.password)).toBe(true);
  });
  test('should update Player profile', () => {
    addPlayer(player);
    updatePlayer(updatedPlayer as Player);
    expect(getPlayer(id)).toStrictEqual({ ...publicPlayer, ...update });
  });
  test('should return all Players', () => {
    addPlayer(player);
    updatePlayer(updatedPlayer as Player);
    const players = getAllPlayers();
    expect(players).toStrictEqual([{ ...player, ...updatedPlayer }]);
    expect(players.length).toBe(1);
  });
  test('should delete Player', () => {
    addPlayer(player);
    removePlayer(id);
    expect(getPlayer(id)).toBeNull();
    expect(getAllPlayers().length).toBe(0);
  });
});
