export type Message = {
  id: string;
  user: string;
  text: string;
  timestamp: string;
};

export type User = {
  id: string;
  username: string;
  avatar_url?: string;
};
