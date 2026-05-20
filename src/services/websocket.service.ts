import { io, Socket } from 'socket.io-client';
import { useAppStore } from '../store/appStore';

class WebSocketService {
  private socket: Socket | null = null;
  private url = import.meta.env.VITE_WS_URL || 'http://localhost:5000';

  connect() {
    if (this.socket?.connected) return;

    const token = localStorage.getItem('accessToken');
    
    this.socket = io(this.url, {
      auth: { token },
      transports: ['websocket'],
      autoConnect: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on('connect', () => {
      console.log('[WebSocket] Connected');
    });

    this.socket.on('disconnect', () => {
      console.log('[WebSocket] Disconnected');
    });

    this.socket.on('error', (err) => {
      console.error('[WebSocket Error]', err);
    });

    // Listen to processing updates
    this.socket.on('processing_update', (data) => {
      console.log('[Processing Update]', data);
      
      useAppStore.getState().setProcessingStatus({
        isActive: data.status !== 'COMPLETED' && data.status !== 'FAILED',
        stage: data.status,
        progress: data.progress || 0,
        message: data.message || '',
      });
    });

    // Case specific events
    this.socket.on('case_updated', (data) => {
      console.log('[Case Updated]', data);
      // We could use react-query invalidation here, or update zustand
      // For now we rely on the component using react-query to refetch or listen to this
    });
  }

  joinCaseRoom(caseId: string) {
    if (this.socket?.connected) {
      this.socket.emit('join_case', caseId);
      console.log(`[WebSocket] Joined case room: ${caseId}`);
    }
  }

  leaveCaseRoom(caseId: string) {
    if (this.socket?.connected) {
      this.socket.emit('leave_case', caseId);
      console.log(`[WebSocket] Left case room: ${caseId}`);
    }
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  getSocket() {
    return this.socket;
  }
}

export const wsService = new WebSocketService();
