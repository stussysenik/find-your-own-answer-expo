/** Mirrors the Convex schema. Convex's branded Id types are assignable to these
 *  plain strings, so query results drop straight into these shapes. */

export type MessageStatus = 'searching' | 'streaming' | 'complete' | 'error';

export interface Source {
  title: string;
  url: string;
  snippet?: string;
  rank?: number;
}

export interface Message {
  _id: string;
  _creationTime: number;
  threadId: string;
  role: 'user' | 'assistant';
  content: string;
  sources?: Source[];
  status: MessageStatus;
  error?: string;
  createdAt: number;
}

export interface Thread {
  _id: string;
  _creationTime: number;
  title: string;
  focusMode: string;
  createdAt: number;
  updatedAt: number;
}
