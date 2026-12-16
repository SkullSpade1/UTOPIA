// Thin IndexedDB layer. Stores ciphertext only.

const DB_NAME = "utopia-records-vault";
const DB_VERSION = 1;

export function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains("meta")) {
        db.createObjectStore("meta");
      }
      if (!db.objectStoreNames.contains("records")) {
        db.createObjectStore("records", { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

function wrap(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export function getMeta(db) {
  return wrap(db.transaction("meta", "readonly").objectStore("meta").get("vault"));
}

export function putMeta(db, meta) {
  return wrap(db.transaction("meta", "readwrite").objectStore("meta").put(meta, "vault"));
}

export function getAllRecords(db) {
  return wrap(db.transaction("records", "readonly").objectStore("records").getAll());
}

export function getRecord(db, id) {
  return wrap(db.transaction("records", "readonly").objectStore("records").get(id));
}

export function putRecord(db, record) {
  return wrap(db.transaction("records", "readwrite").objectStore("records").put(record));
}

export function deleteRecord(db, id) {
  return wrap(db.transaction("records", "readwrite").objectStore("records").delete(id));
}

export async function clearAll(db) {
  await wrap(db.transaction("meta", "readwrite").objectStore("meta").clear());
  await wrap(db.transaction("records", "readwrite").objectStore("records").clear());
}
