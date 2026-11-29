import { randomBytes, pbkdf2Sync } from 'node:crypto';
const password=process.argv[2];
if(!password||password.length<14){console.error('Usage: node scripts/generate-admin-hash.mjs "a-long-unique-password" (minimum 14 characters)');process.exit(1)}
const salt=randomBytes(16),hash=pbkdf2Sync(password,salt,310000,32,'sha256');
const b64=b=>b.toString('base64url');console.log('ADMIN_PASSWORD_HASH='+b64(salt)+'$'+b64(hash));
