/**
 * Builds the "Tools" tab of admin/jsonConfig.json from the tools of the installed @iobroker/mcp-server: a switch per
 * tool (stored in `native.tools`, `false` turns a tool off), grouped, with what the tool may do, and greyed out when an
 * option of the Permissions tab or "Only reading tools" turns it off anyway.
 *
 * Run it after updating @iobroker/mcp-server:  node tasks.js
 * Check that the tab matches the installed version (used by the tests):  node tasks.js --check
 */
const fs = require('node:fs');
const path = require('node:path');

const CONFIG_FILE = path.join(__dirname, 'admin', 'jsonConfig.json');
const TAB = '_tools';

/** Options of the Permissions tab that add tools, and the value that turns them on */
const TOGGLES = {
    allowSetState: true,
    allowObjectChange: true,
    allowInstanceControl: true,
    allowAdapterManagement: true,
    allowScriptChange: true,
    allowPackageInstall: true,
    sendToAllowlist: '*',
};

/** Groups of the tab, the first whose pattern matches the tool name wins */
const GROUPS = [
    { key: 'Scripts', pattern: /script/ },
    { key: 'Instances and adapters', pattern: /instance|adapter|package|log_level/ },
    { key: 'Files', pattern: /file|mkdir/ },
    { key: 'Rooms, functions and devices', pattern: /room|function|device|scene/ },
    { key: 'States and objects', pattern: /state|object|alias|permission|history|usages|_id$/ },
    { key: 'System and logs', pattern: /./ },
];

const LANGUAGES = ['en', 'de', 'ru', 'pt', 'nl', 'fr', 'it', 'es', 'pl', 'uk', 'zh-cn'];

/** What a tool may do, from its annotations */
const KINDS = {
    read: [
        'reads only',
        'liest nur',
        'только читает',
        'apenas lê',
        'leest alleen',
        'lecture seule',
        'solo lettura',
        'solo lee',
        'tylko odczyt',
        'лише читає',
        '只读',
    ],
    change: [
        'changes things',
        'ändert etwas',
        'изменяет',
        'altera',
        'wijzigt',
        'modifie',
        'modifica',
        'modifica',
        'zmienia',
        'змінює',
        '会更改',
    ],
    destructive: [
        'can overwrite, delete or stop',
        'kann überschreiben, löschen oder stoppen',
        'может перезаписывать, удалять или останавливать',
        'pode sobrescrever, excluir ou parar',
        'kan overschrijven, verwijderen of stoppen',
        'peut écraser, supprimer ou arrêter',
        'può sovrascrivere, eliminare o arrestare',
        'puede sobrescribir, eliminar o detener',
        'może nadpisywać, usuwać lub zatrzymywać',
        'може перезаписувати, видаляти або зупиняти',
        '可覆盖、删除或停止',
    ],
};

/** An adapter that answers nothing: enough for the server to register its tools */
function stubAdapter() {
    const noop = () => {};
    const base = {
        name: 'mcp',
        namespace: 'mcp.0',
        host: 'build',
        config: {},
        log: { error: noop, warn: noop, info: noop, debug: noop, silly: noop },
    };
    return new Proxy(base, {
        get: (target, key) => {
            if (key in target) {
                return target[key];
            }
            return typeof key === 'string' && key.endsWith('Async') ? () => Promise.resolve(null) : noop;
        },
    });
}

/**
 * The tools the server offers with the given options.
 *
 * @param {Record<string, unknown>} options permission options
 * @returns {Promise<{name: string, title?: string, annotations?: Record<string, unknown>}[]>} the tools
 */
async function listTools(options) {
    const { createInProcessMcp } = require('@iobroker/mcp-server');
    const mcp = await createInProcessMcp({ adapter: stubAdapter(), language: 'en', ...options });
    try {
        return await mcp.listTools();
    } finally {
        await mcp.close();
    }
}

/** The items of the tab, built from the tools of the installed server */
async function buildTab() {
    const all = await listTools(TOGGLES);
    // A tool that is missing when one option is off needs that option
    const needs = {};
    for (const [toggle, value] of Object.entries(TOGGLES)) {
        const without = new Set(
            (await listTools({ ...TOGGLES, [toggle]: typeof value === 'string' ? '' : false })).map(tool => tool.name),
        );
        for (const tool of all) {
            if (!without.has(tool.name)) {
                (needs[tool.name] ||= []).push(toggle);
            }
        }
    }
    const items = {
        _toolsHint: {
            type: 'infoBox',
            boxType: 'info',
            newLine: true,
            sm: 12,
            text: 'Turn single tools off: a tool without a tick is not offered. Greyed out: turned off anyway by an option in the Permissions tab or by "Only reading tools". After changing them, reload the tools in your MCP client.',
        },
        readOnly: {
            type: 'checkbox',
            newLine: true,
            xs: 12,
            sm: 12,
            label: 'Only reading tools',
            default: false,
            help: 'Offer only the tools that read, whatever the options in the Permissions tab allow.',
        },
    };
    const groups = new Map(GROUPS.map(group => [group.key, []]));
    for (const tool of all) {
        groups.get(GROUPS.find(group => group.pattern.test(tool.name)).key).push(tool);
    }
    let index = 0;
    for (const [key, tools] of groups) {
        if (!tools.length) {
            continue;
        }
        items[`_toolsGroup${index++}`] = { type: 'header', text: key, size: 5, newLine: true, sm: 12 };
        // the reading tools first, otherwise in the order of the server
        const sorted = [...tools].sort(
            (a, b) => Number(!a.annotations?.readOnlyHint) - Number(!b.annotations?.readOnlyHint),
        );
        sorted.forEach((tool, position) => {
            const readOnly = tool.annotations?.readOnlyHint === true;
            const kind = readOnly ? 'read' : tool.annotations?.destructiveHint ? 'destructive' : 'change';
            const off = [
                ...(readOnly ? [] : ['data.readOnly']),
                ...(needs[tool.name] || []).map(toggle => `!data.${toggle}`),
            ];
            const help = {};
            LANGUAGES.forEach((language, i) => (help[language] = `${tool.name} · ${KINDS[kind][i]}`));
            items[`tools.${tool.name}`] = {
                type: 'checkbox',
                ...(position === 0 ? { newLine: true } : {}),
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3,
                label: tool.title || tool.name,
                help,
                default: true,
                ...(off.length ? { disabled: off.join(' || ') } : {}),
            };
        });
    }
    return items;
}

/** The config with the tab built anew, right after the Permissions tab */
async function buildConfig() {
    const config = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    const tab = { type: 'panel', label: 'Tools', items: await buildTab() };
    const tabs = {};
    for (const [key, value] of Object.entries(config.items)) {
        if (key !== TAB) {
            tabs[key] = value;
        }
        if (key === '_permissions') {
            tabs[TAB] = tab;
        }
    }
    config.items = tabs;
    return `${JSON.stringify(config, null, 4)}\n`;
}

/**
 * Whether the tab matches the tools of the installed server.
 *
 * @returns {Promise<boolean>} true if admin/jsonConfig.json is up to date
 */
async function check() {
    // A checkout on Windows may have turned the line endings into CRLF
    return (await buildConfig()) === fs.readFileSync(CONFIG_FILE, 'utf8').replace(/\r\n/g, '\n');
}

module.exports = { buildTab, check };

if (require.main === module) {
    (async () => {
        if (process.argv.includes('--check')) {
            if (!(await check())) {
                console.error('The Tools tab of admin/jsonConfig.json is outdated: run "node tasks.js"');
                process.exit(1);
            }
            console.log('The Tools tab of admin/jsonConfig.json is up to date');
        } else {
            fs.writeFileSync(CONFIG_FILE, await buildConfig());
            console.log('admin/jsonConfig.json: Tools tab written');
        }
    })().catch(error => {
        console.error(error);
        process.exit(1);
    });
}
