export interface Node {
  id: number;
  name: string;
  hostname: string;
  ipv4?: string;
  ipv6?: string;
  isOnline: boolean;
  lastSeen: string;
  user: User;
  tags: string[];
  approvedRoutes: string[];
  announcedRoutes: string[];
}

export interface User {
  id: number;
  name: string;
  displayName?: string;
  email?: string;
  pictureUrl?: string;
  createdAt: string;
}

export interface SystemStats {
  totalNodes: number;
  onlineNodes: number;
  totalUsers: number;
  totalRoutes: number;
}

export interface PreAuthKey {
  id: string;
  user: string;
  key: string;
  reusable: boolean;
  ephemeral: boolean;
  used: boolean;
  expiration?: string;
  createdAt: string;
  aclTags: string[];
}
