import { scrypt as scryptCallback, createCipheriv, randomBytes, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
const scrypt = promisify(scryptCallback);

// Firebase's published scrypt format: scrypt(password, salt + separator),
// then AES-256-CTR encrypt the project's signer key with a zero IV.
// See https://github.com/firebase/scrypt for the format and reference vector.
function currentConfig(account, configuration) {
  const config = configuration?.signIn?.hashConfig || configuration?.signIn?.email?.hashConfig;
  const configs = Array.isArray(config) ? config : [config];
  const current = configs.find(c => c && (c.algorithm === 'SCRYPT' || c.algorithm === 'STANDARD_SCRYPT') &&
    (c.version === undefined || Number(c.version) === Number(account.version || 0)));
  if (!current || current.algorithm !== 'SCRYPT') return null;
  const memoryCost = Number(current.memoryCost ?? current.memCost ?? 14);
  const rounds = Number(current.rounds ?? 8);
  if (!Number.isInteger(memoryCost) || memoryCost < 1 || memoryCost > 17 || rounds < 1 || rounds > 32) return null;
  return { ...current, memoryCost, rounds };
}

async function derive(password, salt, config) {
  const derived = await scrypt(password, Buffer.concat([
    Buffer.from(salt || '', 'base64'), Buffer.from(config.saltSeparator || '', 'base64')
  ]), 64, { N: 2 ** config.memoryCost, r: config.rounds, p: 1, maxmem: 256 * 1024 * 1024 });
  const cipher = createCipheriv('aes-256-ctr', derived.subarray(0, 32), Buffer.alloc(16));
  return Buffer.concat([cipher.update(Buffer.from(config.signerKey, 'base64')), cipher.final()]);
}

export async function verifyPassword(password, account, configuration) {
  const config = currentConfig(account, configuration);
  if (!config || !account.passwordHash || account.disabled || account.mfaInfo?.length) return false;
  const hash = await derive(password, account.salt, config);
  const expected = Buffer.from(account.passwordHash, 'base64');
  return hash.length === expected.length && timingSafeEqual(hash, expected);
}

// The new salt and hash for an account, in the format verifyPassword reads.
export async function hashPassword(password, account, configuration) {
  const config = currentConfig(account, configuration);
  if (!config) throw new Error('This account uses a password format that cannot be reset here');
  const salt = randomBytes(16).toString('base64');
  return { salt, passwordHash: (await derive(password, salt, config)).toString('base64') };
}
