import { create } from 'zustand';
import type { Node, User, SystemStats, PreAuthKey } from './types';

// API Client Class
class HeadscaleAPI {
  private baseURL: string;
  private apiKey: string;

  constructor(baseURL: string = '/api/v1', apiKey: string = 'LNVJIa1.oLUShiW8JOg6cPmlxHWxZG1GRgvDo7m_') {
    this.baseURL = baseURL;
    this.apiKey = apiKey;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Node endpoints
  async getNodes(): Promise<{ nodes: Node[] }> {
    return this.request<{ nodes: Node[] }>('/node');
  }

  async getNode(id: number): Promise<{ node: Node }> {
    return this.request<{ node: Node }>(`/node/${id}`);
  }

  async deleteNode(id: number): Promise<void> {
    await this.request(`/node/${id}`, { method: 'DELETE' });
  }

  async renameNode(id: number, name: string): Promise<{ node: Node }> {
    return this.request<{ node: Node }>(`/node/${id}/rename/${name}`, {
      method: 'POST',
    });
  }

  async setNodeTags(id: number, tags: string[]): Promise<{ node: Node }> {
    return this.request<{ node: Node }>(`/node/${id}/tags`, {
      method: 'POST',
      body: JSON.stringify({ tags }),
    });
  }

  async setApprovedRoutes(id: number, routes: string[]): Promise<{ node: Node }> {
    return this.request<{ node: Node }>(`/node/${id}/routes`, {
      method: 'POST',
      body: JSON.stringify({ routes }),
    });
  }

  // User endpoints
  async getUsers(): Promise<{ users: User[] }> {
    return this.request<{ users: User[] }>('/user');
  }

  async createUser(user: Omit<User, 'id' | 'createdAt'>): Promise<{ user: User }> {
    return this.request<{ user: User }>('/user', {
      method: 'POST',
      body: JSON.stringify(user),
    });
  }

  async deleteUser(id: number): Promise<void> {
    await this.request(`/user/${id}`, { method: 'DELETE' });
  }

  async renameUser(id: number, name: string): Promise<{ user: User }> {
    return this.request<{ user: User }>(`/user/${id}/rename/${name}`, {
      method: 'POST',
    });
  }

  // PreAuthKey endpoints
  async getPreAuthKeys(userId: number): Promise<{ preAuthKeys: PreAuthKey[] }> {
    return this.request<{ preAuthKeys: PreAuthKey[] }>(`/preauthkey?user=${userId}`);
  }

  async createPreAuthKey(data: {
    user: string;
    reusable: boolean;
    ephemeral: boolean;
    expiration?: string;
    aclTags?: string[];
  }): Promise<{ preAuthKey: PreAuthKey }> {
    return this.request<{ preAuthKey: PreAuthKey }>('/preauthkey', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async expirePreAuthKey(id: string): Promise<void> {
    await this.request(`/preauthkey/${id}`, { method: 'POST' });
  }

  // System endpoints
  async getSystemStats(): Promise<SystemStats> {
    const [nodesRes, usersRes] = await Promise.all([
      this.getNodes(),
      this.getUsers(),
    ]);

    const onlineNodes = nodesRes.nodes.filter(node => node.isOnline).length;
    const totalRoutes = nodesRes.nodes.reduce(
      (acc, node) => acc + node.approvedRoutes.length,
      0
    );

    return {
      totalNodes: nodesRes.nodes.length,
      onlineNodes,
      totalUsers: usersRes.users.length,
      totalRoutes,
    };
  }
}

// Singleton instance
export const api = new HeadscaleAPI();

// Zustand store for API state
interface APIStore {
  isConnected: boolean;
  lastError: string | null;
  setConnected: (connected: boolean) => void;
  setError: (error: string | null) => void;
}

export const useAPIStore = create<APIStore>((set) => ({
  isConnected: true,
  lastError: null,
  setConnected: (connected) => set({ isConnected: connected }),
  setError: (error) => set({ lastError: error }),
}));
