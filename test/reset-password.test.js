import test from 'node:test';
import assert from 'node:assert/strict';
import { PGlite } from '../server/node_modules/@electric-sql/pglite/dist/index.js';
import { initialize } from '../server/db.js';
import { verifyPassword } from '../server/passwords.js';
import { resetPassword } from '../server/reset-password.js';

const configuration = { signIn: { hashConfig: { algorithm: 'SCRYPT', signerKey: 'jxspr8Ki0RYycVU8zykbdLGjFQ3McFUH0uiiTvC8pVMXAn210wjLNmdZJzxUECKbm0QsEmYUSDzZvpjeJ9WmXA==', saltSeparator: 'Bw==', rounds: 8, memoryCost: 14 } } };
const source = { salt: '42xEC+ixf3L2lw==', displayName: 'Kept', passwordHash: 'lSrfV15cpx95/sZS2W9c9Kp6i/LVgQNDNC/qzrCnh1SAyZvqmZqAjTdn3aoItz+VHjoZilo78198JAdRuid5lQ==' };

test('a password reset replaces one account\'s password and signs only that account out', async () => {
  const database = new PGlite();
  const pool = { query: (sql, args) => args ? database.query(sql, args) : database.exec(sql).then(results => results.at(-1)) };
  await initialize(pool);
  await pool.query("INSERT INTO settings(key,value) VALUES('firebase-auth-config',$1)", [configuration]);
  for (const id of ['one', 'two']) {
    await pool.query('INSERT INTO accounts(id,email,source) VALUES($1,$2,$3)', [id, id + '@example.test', source]);
    await pool.query("INSERT INTO sessions(digest,account_id,expires_at) VALUES($1,$2,now()+interval '1 hour')", ['session-' + id, id]);
  }
  await pool.query('INSERT INTO accounts(id,email,source) VALUES($1,$2,$3)', ['off', 'off@example.test', { ...source, disabled: true }]);
  const read = async id => (await pool.query('SELECT source FROM accounts WHERE id=$1', [id])).rows[0].source;

  await assert.rejects(resetPassword(pool, 'one', 'too-short'), /at least 12/);
  await assert.rejects(resetPassword(pool, 'missing', 'a-long-enough-one'), /not found/);
  await assert.rejects(resetPassword(pool, 'off', 'a-long-enough-one'), /disabled/);
  assert.deepEqual(await read('one'), source);

  assert.equal(await resetPassword(pool, 'one', 'a-long-enough-one'), 'one@example.test');
  const changed = await read('one');
  assert.equal(await verifyPassword('a-long-enough-one', changed, configuration), true);
  assert.equal(await verifyPassword('user1password', changed, configuration), false);
  assert.equal(changed.displayName, 'Kept');
  assert.deepEqual(await read('two'), source);
  assert.deepEqual((await pool.query('SELECT account_id FROM sessions')).rows, [{ account_id: 'two' }]);
});
