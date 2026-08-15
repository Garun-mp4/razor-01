import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const files = [
  resolve('src/js/legal-page.js'),
  resolve('src/shared/legal.js'),
];
const placeholderPattern = /\[(?:ФИО(?: оператора)?(?: \/ статус)?|ИНН|адрес|e-mail|указать срок|ДАТА ВСТУПЛЕНИЯ|название или username(?: бота)?)\]/giu;
let found = 0;

for (const file of files) {
  const source = await readFile(file, 'utf8');
  const matches = source.match(placeholderPattern) || [];
  if (matches.length) {
    const uniqueMatches = [...new Set(matches)];
    found += uniqueMatches.length;
    console.log(`${file}: ${uniqueMatches.join(', ')}`);
  }
}

if (found) {
  console.log(`\nНайдено placeholders: ${found}. Заполните реквизиты до публикации.`);
  process.exitCode = 1;
} else {
  console.log('Legal placeholders не найдены.');
}
