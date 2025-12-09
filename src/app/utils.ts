/* eslint-disable prettier/prettier */
// import SocketIOClient from 'socket.io-client';
import { io } from 'socket.io-client';

const connectionConfig = {
    transports: ['websocket'],
};

export const socket = io('https://diverx.paulbarberapp.com', connectionConfig);