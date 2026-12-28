// Sets a new password for an existing admin account. Run it in the server's own
// shell (Render > renovation-construction > Shell):
//   node server/reset-password.js
// The password is typed there, is not shown, and is never stored in plain text.
import { pathToFileURL } from 'node:url';
import { hashPassword, verifyPassword } from './passwords.js';

export const MIN_LENGTH = 12;

export async function resetPassword(database, id, password) {
  if (typeof password !== 'string' || password.length < MIN_LENGTH || password.length > 1024) throw new Error(`The password needs at least ${MIN_LENGTH} characters`);
  const account = (await database.query('SELECT id, email, source FROM accounts WHERE id=$1', [id])).rows[0];
  if (!account) throw new Error('Account not found');
  if (account.source.disabled) throw new Error('This account is disabled');
  const settings = (await database.query("SELECT value FROM settings WHERE key='firebase-auth-config'")).rows[0]?.value;
  const change = await hashPassword(password, account.source, settings);
  // Check the new password signs in before replacing the old one.
  if (!await verifyPassword(password, { ...account.source, ...change }, settings)) throw new Error('The new password could not be verified; nothing was changed');
  // One statement: the password changes and the account is signed out everywhere, or neither.
  await database.query(`WITH signed_out AS (DELETE FROM sessions WHERE account_id=$1)
    UPDATE accounts SET source = source || $2::jsonb WHERE id=$1`, [id, JSON.stringify(change)]);
  return account.email;
}

function ask(question, { hidden = false } = {}) {
  const { stdin, stdout } = process;
  return new Promise((resolve, reject) => {
    let answer = '';
    const finish = error => {
      stdin.off('data', read);
      stdin.setRawMode(false);
      stdin.pause();
      stdout.write('\n');
      if (error) reject(error); else resolve(answer);
    };
    const read = chunk => {
      // Paste markers and arrow keys arrive as escape sequences; they are not part of the answer.
      for (const character of chunk.replace(/\x1b\[[0-9;]*[A-Za-z~]/g, '')) {
        if (character === '\r' || character === '\n') return finish();
        if (character === '\u0003' || character === '\u0004') return finish(new Error('Cancelled; nothing was changed'));
        if (character === '\u007f' || character === '\b') {
          if (answer && !hidden) stdout.write('\b \b');
          answer = answer.slice(0, -1);
        } else if (character >= ' ') {
          answer += character;
          if (!hidden) stdout.write(character);
        }
      }
    };
    stdin.setEncoding('utf8');
    // Turn the terminal's own echo off before asking, so nothing typed early shows.
    stdin.setRawMode(true);
    stdout.write(question);
    stdin.on('data', read);
    stdin.resume();
  });
}

export async function run(database) {
  if (!process.stdin.isTTY) throw new Error('Run this in an interactive shell');
  const accounts = (await database.query('SELECT id, email, source FROM accounts ORDER BY email')).rows;
  if (!accounts.length) throw new Error('There are no admin accounts');
  console.log('\nAdmin accounts (the username is the full email):');
  accounts.forEach((account, index) => console.log(`  ${index + 1}. ${account.email}${account.source.disabled ? ' (disabled)' : ''}`));
  const choice = accounts.length === 1 ? 1 : Number((await ask('Which number? ')).trim());
  const account = accounts[choice - 1];
  if (!account) throw new Error('No such number; nothing was changed');
  console.log(`\nNew password for ${account.email}, at least ${MIN_LENGTH} characters. Nothing shows while you type.`);
  const password = await ask('New password: ', { hidden: true });
  if (password.length < MIN_LENGTH) throw new Error(`Too short: it needs at least ${MIN_LENGTH} characters. Nothing was changed`);
  if (password !== await ask('Same password again: ', { hidden: true })) throw new Error('The two did not match; nothing was changed');
  const email = await resetPassword(database, account.id, password);
  console.log(`\nDone. Sign in at /admin/login with ${email} and the new password.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const { pool } = await import('./db.js');
  try {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set; run this in the Render shell');
    await run(pool);
  } catch (error) {
    console.error(`\n${error.message}`);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}
