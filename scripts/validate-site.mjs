import { readFile } from 'node:fs/promises';
const index=await readFile(new URL('../index.html',import.meta.url),'utf8');
const css=await readFile(new URL('../styles.css',import.meta.url),'utf8');
const client=await readFile(new URL('../app.js',import.meta.url),'utf8');
const checks=[
  ['nome Hastur',/HASTUR/i.test(index)],['telefone',/99312-5244/.test(index)],['endereço',/Rua Rio Caçador, 03/i.test(index)],['atendimento a domicílio',/Atendimento a domicílio/i.test(index)],['IA 24h',/IA disponível 24h|triagem inteligente a qualquer hora/i.test(index)],['24 serviços',(index.match(/<li><i>/g)||[]).length>=24],['sem reparos físicos',/Não realizo reparos físicos/i.test(index)],['chat conectado',/fetch\('\/api\/chat'/.test(client)],['layout responsivo',/@media\(max-width:520px\)/.test(css)],['nome antigo removido',!/Lu[ií]s Kau[aã]/i.test(index+css+client)]
];
const failures=checks.filter(([,ok])=>!ok).map(([name])=>name);
if(failures.length){console.error(`Falhas de validação: ${failures.join(', ')}`);process.exit(1)}
console.log(`Site validado: ${checks.length} verificações concluídas.`);
