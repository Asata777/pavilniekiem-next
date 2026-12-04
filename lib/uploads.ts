'use client';

type PendingFilesMap = Map<string, File>;

const pendingFilesMap: PendingFilesMap = new Map();

export const pendingFiles = pendingFilesMap;

export function addPendingFile(blobUrl: string, file: File) {
  pendingFilesMap.set(blobUrl, file);
}

export function getPendingFile(blobUrl: string): File | undefined {
  return pendingFilesMap.get(blobUrl);
}

export function clearPendingFiles() {
  pendingFilesMap.clear();
}

export function removePendingFile(blobUrl: string) {
  pendingFilesMap.delete(blobUrl);
}