import WebSocket from 'ws';
import { ResponseMessage } from '../types/message';
export type Post = {
  destination: WebSocket;
  msg: ResponseMessage;
};
const parse = (msg: string) => JSON.parse(msg);
const stringify = (msg: { data: unknown }) => {
  const { data, ...other } = msg;
  const stringified = JSON.stringify({ data: JSON.stringify(data), ...other });
  return stringified;
};

export const messenger = {
  parseMessage: (msg: string) => parse(msg),
  sendMessageToOne: (destination: WebSocket, msg: ResponseMessage) => {
    const messageToSend = stringify(msg);
    destination.send(messageToSend);
  },
  sendMessageToAll: (posts: Post[]) => {
    posts.forEach(({ destination, msg }) => {
      const messageToSend = stringify(msg);
      destination.send(messageToSend);
    });
  },
};
