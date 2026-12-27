// Turns the finished build (dist) into the folder for Hostinger: adds .htaccess and the PHP chat and email code.
// The chat instructions and welcome emails are copied from api/*.js, so the wording is written in one place only.
import fs from 'node:fs';
import { SYSTEM_PROMPT } from '../api/chat.js';
import { WELCOME } from '../api/lead-notify.js';

const out = 'dist-hostinger';
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync('dist', out, { recursive: true });
fs.copyFileSync('hostinger/.htaccess', `${out}/.htaccess`);
fs.cpSync('hostinger/api', `${out}/api`, { recursive: true });
const php = JSON.stringify({ prompt: SYSTEM_PROMPT, welcome: WELCOME }).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
fs.writeFileSync(`${out}/api/_content.php`, `<?php\n// Written by scripts/build-hostinger.mjs from api/*.js. Do not edit here.\nreturn json_decode('${php}', true);\n`);
console.log(`Hostinger folder ready: ${out}`);
