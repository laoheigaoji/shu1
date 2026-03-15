export interface User {
  id: string;
  nickname: string;
  avatar: string;
  balance: number;
}

export interface Merchant {
  id: string;
  name: string;
  avatar: string;
  description: string;
  isFollowed: boolean;
}

export interface Announcement {
  id: string;
  title: string;
  date: string;
  content: string;
}

export interface Prediction {
  id: string;
  title: string;
  releaseDate: string;
  publicDate: string;
  price: number;
  isLocked: boolean;
  content?: string;
  history?: {
    id: string;
    title: string;
    content: string;
    date: string;
  }[];
}
