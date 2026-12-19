export type QueuedScout = {
	id: string;
	name: string;
	robot: { teamKey: string; color: string } | null;
	matchKey: string | null;
};
export let scoutQueue: QueuedScout[] = [];
export let currentMatchKey: string = 'QM1';

export function updateQueue(newQueue: QueuedScout[]) {
	scoutQueue = newQueue;
}

export function updateMatchKey(newKey: string) {
	currentMatchKey = newKey;
}
