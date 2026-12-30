import disk from 'fs';
for (const test of disk.readdirSync('/input')) disk.writeFileSync('/output/' + test.slice(0, -2) + 'out', disk.readFileSync('/input/' + test, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));
