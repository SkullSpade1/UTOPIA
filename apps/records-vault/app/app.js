// UI wiring for the records vault.

import * as vault from "./vault.js";

const CATEGORIES = [
  ["id", "ID and identity"],
  ["housing", "Housing (lease, notices)"],
  ["benefits", "Benefits (SNAP, Medicaid, letters)"],
  ["medical", "Medical"],
  ["legal", "Legal (court papers)"],
  ["other", "Other"],
];

const LOCK_AFTER_MS = 5 * 60 * 1000;

const $ = (selector) => document.querySelector(selector);
const elements = {
  setup: $("#setup"),
  unlock: $("#unlock"),
  vault: $("#vault"),
  setupForm: $("#setup-form"),
  setupPassphrase: $("#setup-passphrase"),
  setupConfirm: $("#setup-confirm"),
  setupAck: $("#setup-ack"),
  unlockForm: $("#unlock-form"),
  unlockPassphrase: $("#unlock-passphrase"),
  lockButton: $("#lock-button"),
  status: $("#status"),
  addForm: $("#add-form"),
  fileInput: $("#file-input"),
  categorySelect: $("#category-select"),
  notesInput: $("#notes-input"),
  recordList: $("#record-list"),
  emptyState: $("#empty-state"),
  exportButton: $("#export-button"),
  restoreForm: $("#restore-form"),
  restoreFile: $("#restore-file"),
  restorePassphrase: $("#restore-passphrase"),
  printButton: $("#print-button"),
  setupRecovery: $("#setup-recovery"),
  setupRecoveryKey: $("#setup-recovery-key"),
  setupRecoveryContinue: $("#setup-recovery-continue"),
  recoveryUnlockForm: $("#recovery-unlock-form"),
  recoveryInput: $("#recovery-input"),
  rotatePassphrase: $("#rotate-passphrase"),
  rotateRecoveryButton: $("#rotate-recovery-button"),
  rotateRecoveryResult: $("#rotate-recovery-result"),
  changePassphraseForm: $("#change-passphrase-form"),
  currentPassphrase: $("#current-passphrase"),
  currentRecoveryKey: $("#current-recovery-key"),
  newPassphrase: $("#new-passphrase"),
  newPassphraseConfirm: $("#new-passphrase-confirm"),
};

let records = [];
let lockTimer = null;

function setStatus(message, kind = "info") {
  elements.status.textContent = message;
  elements.status.dataset.kind = kind;
}

function show(section) {
  for (const name of ["setup", "unlock", "vault"]) {
    elements[name].hidden = name !== section;
  }
  elements.lockButton.hidden = section !== "vault";
}

function startLockTimer() {
  clearTimeout(lockTimer);
  lockTimer = setTimeout(() => {
    vault.lock();
    show("unlock");
    setStatus("Locked automatically after inactivity.", "info");
  }, LOCK_AFTER_MS);
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function categoryLabel(value) {
  return CATEGORIES.find(([key]) => key === value)?.[1] ?? value;
}

async function refreshRecords() {
  records = await vault.listRecords();
  elements.recordList.replaceChildren();
  elements.emptyState.hidden = records.length > 0;
  for (const record of records) {
    const item = document.createElement("li");
    item.className = "record";

    const info = document.createElement("div");
    info.className = "record-info";
    const title = document.createElement("strong");
    title.textContent = record.name;
    const detail = document.createElement("span");
    detail.className = "muted";
    detail.textContent = `${categoryLabel(record.category)} · ${formatSize(record.size)} · ${new Date(record.createdAt).toLocaleDateString()}`;
    info.append(title, detail);
    if (record.notes) {
      const notes = document.createElement("span");
      notes.className = "notes";
      notes.textContent = record.notes;
      info.append(notes);
    }

    const actions = document.createElement("div");
    actions.className = "record-actions";
    const download = document.createElement("button");
    download.type = "button";
    download.textContent = "Download";
    download.addEventListener("click", () => openRecord(record));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "danger";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => deleteRecord(record));
    actions.append(download, remove);

    item.append(info, actions);
    elements.recordList.append(item);
  }
}

async function openRecord(record) {
  try {
    const file = await vault.getFile(record.id);
    const url = URL.createObjectURL(file.blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (error) {
    setStatus(error.message, "error");
  }
}

async function deleteRecord(record) {
  if (!confirm(`Delete "${record.name}"? This cannot be undone.`)) return;
  try {
    await vault.removeRecord(record.id);
    await refreshRecords();
    setStatus("Document deleted.", "info");
  } catch (error) {
    setStatus(error.message, "error");
  }
}

function setupCategoryOptions() {
  for (const [value, label] of CATEGORIES) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = label;
    elements.categorySelect.append(option);
  }
}

async function handleSetup(event) {
  event.preventDefault();
  const passphrase = elements.setupPassphrase.value;
  const confirmValue = elements.setupConfirm.value;
  if (passphrase.length < 12) {
    setStatus("Use at least 12 characters. Longer is better.", "error");
    return;
  }
  if (passphrase !== confirmValue) {
    setStatus("The two passphrases do not match.", "error");
    return;
  }
  if (!elements.setupAck.checked) {
    setStatus("Please acknowledge that a lost passphrase means lost documents.", "error");
    return;
  }
  try {
    const recoveryKey = await vault.createVault(passphrase);
    elements.setupForm.reset();
    elements.setupForm.hidden = true;
    elements.setupRecoveryKey.textContent = recoveryKey;
    elements.setupRecovery.hidden = false;
    elements.setupRecoveryKey.focus();
    setStatus("Vault created. Save your recovery key, then continue.", "info");
  } catch (error) {
    setStatus(error.message, "error");
  }
}

function finishSetup() {
  elements.setupRecovery.hidden = true;
  elements.setupForm.hidden = false;
  show("vault");
  startLockTimer();
  refreshRecords();
  setStatus("Vault ready on this device. Export a backup soon.", "info");
}

async function handleRecoveryUnlock(event) {
  event.preventDefault();
  try {
    await vault.unlockWithRecoveryKey(elements.recoveryInput.value);
    elements.recoveryUnlockForm.reset();
    show("vault");
    startLockTimer();
    await refreshRecords();
    setStatus("Unlocked with your recovery key.", "info");
  } catch {
    setStatus("That recovery key does not match this vault.", "error");
  }
}

async function handleRotateRecovery() {
  try {
    const recoveryKey = await vault.regenerateRecoveryKey(elements.rotatePassphrase.value);
    elements.rotatePassphrase.value = "";
    elements.rotateRecoveryResult.textContent = recoveryKey;
    elements.rotateRecoveryResult.hidden = false;
    setStatus("New recovery key created. The old one no longer works.", "info");
  } catch {
    setStatus("Could not create a new recovery key: check your passphrase.", "error");
  }
}

async function handleChangePassphrase(event) {
  event.preventDefault();
  const newPassphrase = elements.newPassphrase.value;
  if (newPassphrase.length < 12) {
    setStatus("Use at least 12 characters for the new passphrase.", "error");
    return;
  }
  if (newPassphrase !== elements.newPassphraseConfirm.value) {
    setStatus("The two new passphrases do not match.", "error");
    return;
  }
  const recoveryKey = elements.currentRecoveryKey.value.trim();
  const current = recoveryKey
    ? { recoveryKey }
    : { passphrase: elements.currentPassphrase.value };
  try {
    await vault.changePassphrase(current, newPassphrase);
    elements.changePassphraseForm.reset();
    setStatus("Passphrase changed. Your recovery key still works.", "info");
  } catch {
    setStatus("Could not change the passphrase: check the current passphrase or recovery key.", "error");
  }
}

async function handleUnlock(event) {
  event.preventDefault();
  try {
    await vault.unlock(elements.unlockPassphrase.value);
    elements.unlockForm.reset();
    show("vault");
    startLockTimer();
    await refreshRecords();
    setStatus("Unlocked.", "info");
  } catch {
    setStatus("Wrong passphrase, or this is not the vault's passphrase.", "error");
  }
}

function handleLock() {
  vault.lock();
  clearTimeout(lockTimer);
  show("unlock");
  records = [];
  elements.recordList.replaceChildren();
  setStatus("Locked.", "info");
}

async function handleAdd(event) {
  event.preventDefault();
  const files = [...elements.fileInput.files];
  if (!files.length) {
    setStatus("Choose a file first.", "error");
    return;
  }
  let saved = 0;
  try {
    for (const file of files) {
      await vault.addFile(file, {
        category: elements.categorySelect.value,
        notes: elements.notesInput.value.trim(),
      });
      saved += 1;
    }
    elements.addForm.reset();
    await refreshRecords();
    setStatus(
      saved === 1 ? `Saved "${files[0].name}" encrypted on this device.` : `Saved ${saved} documents encrypted on this device.`,
      "info"
    );
  } catch (error) {
    await refreshRecords();
    setStatus(`${files[saved]?.name ?? "File"}: ${error.message}`, "error");
  }
}

async function handleExport() {
  try {
    const bundle = await vault.exportBackup();
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `records-vault-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    setStatus("Encrypted backup exported. Keep it somewhere safe.", "info");
  } catch (error) {
    setStatus(error.message, "error");
  }
}

async function handleRestore(event) {
  event.preventDefault();
  const file = elements.restoreFile.files[0];
  if (!file) {
    setStatus("Choose a backup file first.", "error");
    return;
  }
  try {
    const data = JSON.parse(await file.text());
    await vault.restoreBackup(data, elements.restorePassphrase.value);
    elements.restoreForm.reset();
    show("vault");
    startLockTimer();
    await refreshRecords();
    setStatus("Backup restored and unlocked.", "info");
  } catch (error) {
    setStatus(error.message, "error");
  }
}

async function handlePrint() {
  try {
    const sections = [];
    for (const record of records) {
      const file = await vault.getFile(record.id);
      const url = URL.createObjectURL(file.blob);
      let preview = `<p class="note">${file.name} (${file.type || "unknown type"}) cannot be shown inline. Open it from the vault.</p>`;
      if (file.type.startsWith("image/")) {
        preview = `<img src="${url}" alt="${escapeHtml(file.name)}">`;
      } else if (file.type === "application/pdf") {
        preview = `<embed src="${url}" type="application/pdf">`;
      }
      sections.push(`
        <section>
          <h2>${escapeHtml(record.name)}</h2>
          <p class="meta">${escapeHtml(categoryLabel(record.category))} · added ${new Date(record.createdAt).toLocaleDateString()}${record.notes ? ` · ${escapeHtml(record.notes)}` : ""}</p>
          ${preview}
        </section>`);
    }
    const win = window.open("", "_blank");
    if (!win) {
      throw new Error("Allow pop-ups to print the packet.");
    }
    win.document.write(`<!doctype html><html><head><title>Records packet</title>
      <style>body{font-family:system-ui,sans-serif;margin:2rem}section{page-break-after:always;margin-bottom:2rem}
      img,embed{max-width:100%;max-height:90vh}h2{font-size:1.1rem}.meta,.note{color:#555;font-size:.85rem}</style>
      </head><body><h1>Records packet</h1>${sections.join("")}</body></html>`);
    win.document.close();
    setTimeout(() => win.print(), 500);
  } catch (error) {
    setStatus(error.message, "error");
  }
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

async function start() {
  setupCategoryOptions();
  elements.setupForm.addEventListener("submit", handleSetup);
  elements.setupRecoveryContinue.addEventListener("click", finishSetup);
  elements.unlockForm.addEventListener("submit", handleUnlock);
  elements.recoveryUnlockForm.addEventListener("submit", handleRecoveryUnlock);
  elements.rotateRecoveryButton.addEventListener("click", handleRotateRecovery);
  elements.changePassphraseForm.addEventListener("submit", handleChangePassphrase);
  elements.lockButton.addEventListener("click", handleLock);
  elements.addForm.addEventListener("submit", handleAdd);
  elements.exportButton.addEventListener("click", handleExport);
  elements.restoreForm.addEventListener("submit", handleRestore);
  elements.printButton.addEventListener("click", handlePrint);
  for (const event of ["pointerdown", "keydown"]) {
    document.addEventListener(event, () => {
      if (vault.isUnlocked()) startLockTimer();
    });
  }

  try {
    const hasVault = await vault.init();
    show(hasVault ? "unlock" : "setup");
  } catch (error) {
    setStatus(`Storage is unavailable: ${error.message}`, "error");
    show("unlock");
  }

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {
      // Offline mode is an enhancement; the vault still works online.
    });
  }
}

start();
