import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';

describe('Tools tab', () => {
    it('lists the tools of the installed @iobroker/mcp-server (run "npm run build:tools" after updating it)', () => {
        const result = spawnSync(process.execPath, ['tasks.js', '--check'], {
            cwd: path.join(__dirname, '..'),
            encoding: 'utf8',
        });
        assert.equal(result.status, 0, `${result.stdout}${result.stderr}`);
    });
});
