export interface Profile {
  name: string;
  password: string;
}
export interface Player extends Profile {
  id: string;
}
export type UpdatePlayer = Partial<Player>;
export type Players = {
  [key: string]: Profile;
};
export type PublicProfile = Omit<Profile, 'password'>;
export type User = {
  name: string;
  index: string;
};
