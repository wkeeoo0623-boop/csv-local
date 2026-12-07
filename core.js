(function(root){
  'use strict';
  function parse(text, delimiter=',') {
    text=text.replace(/^\uFEFF/,'');
    if (!text) return [];
    const rows=[]; let row=[], cell='', quoted=false, closed=false;
    for(let i=0;i<text.length;i++){
      const c=text[i];
      if(quoted){if(c==='"'){if(text[i+1]==='"'){cell+='"';i++;}else{quoted=false;closed=true;}}else cell+=c;continue;}
      if(c===delimiter){row.push(cell);cell='';closed=false;}
      else if(c==='\r'||c==='\n'){if(c==='\r'&&text[i+1]==='\n')i++;row.push(cell);rows.push(row);row=[];cell='';closed=false;}
      else if(c==='"'&&!cell&&!closed)quoted=true;
      else {if(closed||c==='"')throw Error('Invalid quote near character '+(i+1));cell+=c;}
    }
    if(quoted)throw Error('Unclosed quoted field');
    if(cell||row.length||closed||!/[\r\n]$/.test(text)){row.push(cell);rows.push(row);}
    return rows;
  }
  function clean(rows, options={}){
    const {trim=true,blank=true,dedupe=true,header=true}=options;
    let empty=0,duplicates=0; const seen=new Set(), output=[];
    rows.forEach((r,i)=>{const cells=r.map(v=>trim?v.trim():v);
      if(i===0&&header){output.push(cells);return;}
      if(blank&&cells.every(v=>v==='')){empty++;return;}
      const key=JSON.stringify(cells);
      if(dedupe&&seen.has(key)){duplicates++;return;}
      seen.add(key);output.push(cells);
    });return {rows:output,empty,duplicates};
  }
  function stringify(rows,{delimiter=',',safe=true}={}){
    return rows.map(r=>r.map(v=>{v=String(v);if(safe&&/^[\s\u0000-\u001f]*[=+@-]/.test(v))v="'"+v;
      return v.includes(delimiter)||/["\r\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v;
    }).join(delimiter)).join('\r\n');
  }
  const api={parse,clean,stringify};if(typeof module!=='undefined')module.exports=api;else root.CSVLocal=api;
})(typeof globalThis!=='undefined'?globalThis:this);
