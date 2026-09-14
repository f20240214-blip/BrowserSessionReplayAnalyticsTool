interface SnapshotPayload {
	dom: string
	scrollX: number
	scrollY: number
	height: number
	width: number
}

export interface DeserializedSnapshot {
	document: Document
	scrollX: number
	scrollY: number
	height: number
	width: number
}

export interface SnapshotEventInput {
	payload: SnapshotPayload
}

export function deserializeSnapshot(
	snapshot: SnapshotEventInput,
): DeserializedSnapshot {
	const document = new DOMParser().parseFromString(
		snapshot.payload.dom,
		'text/html',
	)

	return {
		document,
		scrollX: snapshot.payload.scrollX,
		scrollY: snapshot.payload.scrollY,
		height: snapshot.payload.height,
		width: snapshot.payload.width,
	}
}
