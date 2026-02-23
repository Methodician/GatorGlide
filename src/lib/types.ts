import type { STATUSES } from './constants';

export type IdeaStatus = (typeof STATUSES)[number];

export type Idea = {
  id: string;
  brainDumpText: string;
  title: string;
  summary: string;
  labels: string[];
  status: IdeaStatus;
  createdAt: string; // ISO string for serializability
};
