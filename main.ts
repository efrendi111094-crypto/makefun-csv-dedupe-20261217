// Writes the judged entry text: a complete main.mjs CSV dedupe program
// (under the 1000-character gate) to /output/entry.txt.
import { writeFileSync } from 'node:fs';

const program = `// CSV dedupe: header once, exact duplicate data rows dropped.
// Whole lines compared as-is (no parsing/trimming), so quoted
// commas, spaces and CR LF endings survive untouched.
import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
const name=readdirSync('/input')[0];
const text=readFileSync('/input/'+name,'utf8');
const lines=text?text.split('\\n'):[];
if(text.endsWith('\\n'))lines.pop(); // newline ending the last row
if(lines.at(-1)==='')lines.pop(); // ignore one trailing empty line
// One read, one split, one pass, one join. Set = O(1) duplicate
// checks, first occurrences in original order. Header (row 0)
// prints once, is not a data row, never enters the set.
const seen=new Set(),out=[];
for(let i=0;i<lines.length;i++){
  const line=lines[i];
  if(i>0){
    if(seen.has(line))continue;
    seen.add(line);
  }
  out.push(line);
}
writeFileSync('/output/'+name.replace(/\\.in$/,'.out'),
  out.length?out.join('\\n')+'\\n':'');
`;

writeFileSync('/output/entry.txt', program);
