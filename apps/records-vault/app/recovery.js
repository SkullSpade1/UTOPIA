// Human-readable recovery keys, encoded with Crockford base32
// (no I, L, O or U, so keys cannot be confused with 1, 0 or each other).

const ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
const KEY_BYTES = 20; // 160 bits
const GROUP_SIZE = 4;

export function encodeBase32(bytes) {
  let bits = 0;
  let value = 0;
  let out = "";
  for (const byte of bytes) {
    value = (value << 8) | byte;
    bits += 8;
    while (bits >= 5) {
      out += ALPHABET[(value >>> (bits - 5)) & 31];
      bits -= 5;
    }
  }
  if (bits > 0) {
    out += ALPHABET[(value << (5 - bits)) & 31];
  }
  return out;
}

export function decodeBase32(text) {
  let bits = 0;
  let value = 0;
  const bytes = [];
  for (const char of text) {
    const index = ALPHABET.indexOf(char);
    if (index === -1) {
      throw new Error(`Invalid recovery key character: ${char}`);
    }
    value = (value << 5) | index;
    bits += 5;
    if (bits >= 8) {
      bytes.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return new Uint8Array(bytes);
}

export function formatRecoveryKey(encoded) {
  return encoded.match(new RegExp(`.{1,${GROUP_SIZE}}`, "g")).join("-");
}

export function generateRecoveryKey(random = (length) => crypto.getRandomValues(new Uint8Array(length))) {
  return formatRecoveryKey(encodeBase32(random(KEY_BYTES)));
}

// Accepts keys typed with dashes, spaces, or lower case, and folds the
// ambiguous characters Crockford treats as equivalent.
export function normalizeRecoveryKey(input) {
  return String(input)
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/O/g, "0")
    .replace(/[IL]/g, "1");
}

export function isValidRecoveryKey(input) {
  try {
    return decodeBase32(normalizeRecoveryKey(input)).length === KEY_BYTES;
  } catch {
    return false;
  }
}
