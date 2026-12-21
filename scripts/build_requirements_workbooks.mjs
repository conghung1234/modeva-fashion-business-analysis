// Documentation exports only. Requires @oai/artifact-tool in Node's package path.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { Workbook, SpreadsheetFile, FileBlob } from '@oai/artifact-tool';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const temp=path.join(root,'tmp/p04-07');
const output=path.join(root,'exports/excel');
const data=JSON.parse(await fs.readFile(path.join(temp,'workbooks.json'),'utf8'));
await fs.mkdir(output,{recursive:true});

function letter(n){let s=''; for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;}

function records(wb,name,headers,rows,widths,frozenColumns=1){
  const sheet=wb.worksheets.add(name);
  const end=`${letter(headers.length-1)}${rows.length+1}`;
  const range=sheet.getRange(`A1:${end}`);
  assert(rows.every(r=>r.length===headers.length));
  assert(rows.flat().every(v=>typeof v==='string'&&!v.startsWith('=')),'Source text must remain literal');
  range.values=[headers,...rows];
  range.format.font={name:'Helvetica Neue',size:10,color:'#202423'};
  range.format.wrapText=true;
  range.format.verticalAlignment='center';
  range.format.horizontalAlignment='left';
  range.setNumberFormat('@');
  const table=sheet.tables.add(`A1:${end}`,true,`${name}Table`);
  table.style='TableStyleLight1'; table.showFilterButton=true;
  sheet.getRange(`A1:${letter(headers.length-1)}1`).format={
    fill:'#EDF1F4',font:{name:'Helvetica Neue',size:10,bold:true,color:'#202423'},
    horizontalAlignment:'center',verticalAlignment:'center',wrapText:true,rowHeight:38,
  };
  widths.forEach((w,i)=>sheet.getRange(`${letter(i)}1:${letter(i)}${rows.length+1}`).format.columnWidth=w);
  rows.forEach((row,i)=>{
    const lines=Math.max(...row.map((v,j)=>Math.ceil(v.length/Math.max(8,widths[j]-3))));
    sheet.getRange(`A${i+2}:${letter(headers.length-1)}${i+2}`).format.rowHeight=Math.max(42,lines*15+12);
  });
  sheet.freezePanes.freezeRows(1);sheet.freezePanes.freezeColumns(frozenColumns);
  return {sheet,headers,rows,end};
}

function readMe(wb,recordsCount,isCatalogue=false){
  const notes=isCatalogue ? [
    ['Business data','Mô phỏng / Draft-Proposed; chưa baseline'],
    ['Phạm vi','80 yêu cầu /19 trường, một dòng cho mỗi Requirement_ID.'],
    ['Giá trị nguồn','Giữ nguyên Source, parent, status, priority, release và Open_Questions từ CSV.'],
    ['Trạng thái','Proposed/Needs clarification không là Approved hoặc chức năng đã thực hiện.'],
    ['Refresh','Chạy traceability_pipeline.py --write rồi build_requirements_workbooks.mjs.'],
    data.sources.find(r=>r[0]==='Catalogue'),
  ]:data.sources;
  const rows=[['MODEVA','Mô phỏng / Draft-Proposed. '+recordsCount],...notes];
  const item=records(wb,'Read_me',['Mục','Nội dung / nguồn'],rows,[25,115]);
  rows.forEach((r,i)=>{
    if(r[1].startsWith('https://')){
      item.sheet.getCell(i+1,1).formulas=[[`=HYPERLINK("${r[1]}","${r[0]} trên GitHub")`]];
      item.sheet.getCell(i+1,1).format.font={color:'#245E4A',underline:'single'};
    }
  });
  return item;
}

async function saveAndVerify(filename,wb,items){
  wb.recalculate();
  const errors=await wb.inspect({kind:'match',searchTerm:'#REF!|#DIV/0!|#VALUE!|#NAME\\?|#NUM!|#NULL!|#SPILL!|#CALC!',options:{useRegex:true,maxResults:20},maxChars:1200});
  await fs.writeFile(path.join(temp,`${filename}.inspect.txt`),errors.ndjson);
  const saved=await SpreadsheetFile.exportXlsx(wb);await saved.save(path.join(output,filename));
  // Artifact Tool writes an inspection sidecar; keep it with authoring evidence only.
  const sidecar=path.join(output,`${filename}.inspect.ndjson`);
  await fs.copyFile(sidecar,path.join(temp,`${filename}.export-inspect.ndjson`));
  await fs.unlink(sidecar);
  const reopened=await SpreadsheetFile.importXlsx(await FileBlob.load(path.join(output,filename)));
  const hyperlinkProof=[];
  for(const item of items){
    const sheet=reopened.worksheets.getItem(item.sheet.name);
    assert.deepEqual(sheet.getRange(`A1:${letter(item.headers.length-1)}1`).values,[item.headers]);
    const expected=[item.headers,...item.rows];
    const actual=sheet.getRange(`A1:${item.end}`).values;
    expected.forEach((row,i)=>row.forEach((value,j)=>{
      if(item.sheet.name==='Read_me'&&j===1&&value.startsWith('https://')){
        assert.equal(sheet.getCell(i,j).formulas[0][0],`=HYPERLINK("${value}","${row[0]} trên GitHub")`);
        assert.equal(actual[i][j],`${row[0]} trên GitHub`);
        hyperlinkProof.push({sheet:sheet.name,cell:`B${i+1}`,target:value});
      }else assert.equal(actual[i][j],value,`${filename}:${sheet.name}:${i}:${j}`);
    }));
    assert.equal(sheet.tables.items.length,1);
    assert.equal(sheet.tables.items[0].showFilterButton,true);
    // Review every sheet and horizontally separated data blocks. Long record tables stay scrollable.
    for(let start=0;start<item.headers.length;start+=6){
      const finish=Math.min(start+5,item.headers.length-1);
      const preview=await reopened.render({sheetName:sheet.name,range:`${letter(start)}1:${letter(finish)}${Math.min(item.rows.length+1,5)}`,scale:1,format:'png'});
      await fs.writeFile(path.join(temp,`${filename}-${sheet.name}-${letter(start)}.png`),new Uint8Array(await preview.arrayBuffer()));
    }
    if(sheet.name==='Read_me'){
      const preview=await reopened.render({sheetName:sheet.name,range:`A6:B${item.rows.length+1}`,scale:1,format:'png'});
      await fs.writeFile(path.join(temp,`${filename}-sources.png`),new Uint8Array(await preview.arrayBuffer()));
    }
  }
  await fs.writeFile(path.join(temp,`${filename}.links.json`),JSON.stringify(hyperlinkProof,null,2));
  console.log(`Passed saved/reopened: ${filename}; ${items.map(i=>`${i.sheet.name}=${i.rows.length}`).join(', ')}; every value/formula compared, filters preserved.`);
}

const rtm=Workbook.create({defaultFont:'Helvetica Neue'});
const trace=records(rtm,'FR_trace',data.trace_headers,data.trace,[24,28,13,34,15,15,32,46,46,15,22,17,24,25,38,65,43],3);
const others=records(rtm,'Other_requirements',data.other_headers,data.others,[18,13,30,32,25,25,38,45,24,18],1);
const rtmHelp=readMe(rtm,'41 FR /103 đường trace;39 yêu cầu khác.');
await saveAndVerify('Requirements_Traceability_Matrix.xlsx',rtm,[trace,others,rtmHelp]);

if(!process.argv.includes('--rtm-only')){
const catalogue=Workbook.create({defaultFont:'Helvetica Neue'});
const cat=records(catalogue,'Requirements',data.catalogue_headers,data.catalogue,[18,16,40,85,85,25,75,20,26,38,30,42,30,45,30,75,75,85,18],1);
const catHelp=readMe(catalogue,'80 yêu cầu nguồn /19 trường, giữ nguyên giá trị.',true);
await saveAndVerify('Requirements_Catalogue.xlsx',catalogue,[cat,catHelp]);

}
