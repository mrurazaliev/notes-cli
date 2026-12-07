import { add, list, search, remove } from './commands.js';

const [command, ...args] = process.argv.slice(2);
const commands = {
  add: () => add(args.join(' ')),
  list,
  search: () => search(args.join(' ')),
  remove: () => remove(args[0]),
};

if (!commands[command]) {
  console.error(`Unknown command: ${command ?? '(none)'}. Use: add | list | search | remove`);
  process.exit(1);
}

try {
  await commands[command]();
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
}