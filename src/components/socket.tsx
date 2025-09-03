'use client';
/* eslint-disable react-hooks/exhaustive-deps */
import { useSocket } from '@/lib/useSocket';
import { useEffect } from 'react';

export default function Socket() {
    const { socket, connected } = useSocket({ role: 'dashboard' });
    useEffect(() => {
        socket.emit('join', 'dashboard');

        const onNew = (o: any) => console.log('New order', o);

        socket.on('new-order', onNew);
        return () => {
            socket.on('new-order', onNew);
        };
    }, [socket]);
    return <div>Socket connected: {String(connected)}</div>;
}