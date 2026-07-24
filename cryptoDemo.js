import crypto from 'crypto'

const HASH = crypto.createHash('sha256')
HASH.update('password123');
console.log(HASH.digest('hex'))