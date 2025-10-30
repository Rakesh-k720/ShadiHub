import { supabase, TABLES } from '../lib/supabase';
import type { Message } from '../types';

export class ChatWebSocket {
  private socket: WebSocket | null = null;
  private url: string;
  private onMessageCallback: (msg: Message) => void;

  constructor(url: string, onMessage: (msg: Message) => void) {
    this.url = url;
    this.onMessageCallback = onMessage;
  }

  async connect() {
    this.socket = new WebSocket(this.url);

    this.socket.onopen = () => {
      console.log('WebSocket connected');
      this.loadHistory();
    };

    this.socket.onmessage = async (event) => {
      const message = JSON.parse(event.data) as Message;
      await this.persistMessage(message);
      this.onMessageCallback(message);
    };

    this.socket.onclose = () => {
      console.log('WebSocket disconnected');
    };
  }

  async send(message: string) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      const newMessage = {
        user: 'You',
        text: message,
        timestamp: new Date().toISOString()
      };
      this.socket.send(JSON.stringify(newMessage));
    }
  }

  private async persistMessage(message: Message) {
    await supabase.from(TABLES.MESSAGES).insert({
      content: message.text,
      user_id: 'temp-user', // Replace with auth later
      created_at: message.timestamp
    });
  }

  private async loadHistory() {
    const { data } = await supabase
      .from(TABLES.MESSAGES)
      .select('*')
      .order('created_at', { ascending: true })
      .limit(50);

    if (data) {
      data.forEach((msg) => {
        this.onMessageCallback({
          id: msg.id,
          user: msg.user_id,
          text: msg.content,
          timestamp: msg.created_at
        });
      });
    }
  }

  disconnect() {
    this.socket?.close();
  }
}
