import fs from 'node:fs';
for (const id of fs.readdirSync('/input')) fs.writeFileSync('/output/' + id.slice(0, -2) + 'out', fs.readFileSync('/input/' + id, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
