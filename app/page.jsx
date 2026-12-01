'use client';
import {useState} from 'react';
import {validateImage} from '../lib/metadata.mjs';

export default function Page(){
  const [file,setFile]=useState(null);
  const [metadata,setMetadata]=useState(null);
  const [error,setError]=useState('');
  const [busy,setBusy]=useState(false);

  async function submit(e){
    e.preventDefault();
    if(busy) return;
    setError('');setMetadata(null);
    try{
      if(!file) throw new Error('Choose an image.');
      validateImage(file.type,file.size);
      setBusy(true);
      const res=await fetch('/api/metadata',{method:'POST',headers:{'Content-Type':file.type},body:file});
      const data=await res.json();
      if(!res.ok) throw new Error(data.error || 'Request failed.');
      setMetadata(data);
    }catch(e){setError(e.message);}finally{setBusy(false);}
  }

  function download(){
    const url=URL.createObjectURL(new Blob([JSON.stringify(metadata,null,2)],{type:'application/json'}));
    const link=document.createElement('a');link.href=url;link.download='metadata.json';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }

  return <main><h1>Image Metadata Lab</h1><p>Generate a title, description and keywords for an image.</p>
    <p className="notice">Images are sent to OpenAI. Only upload images you have permission to process. Local demo only.</p>
    <form onSubmit={submit}><label htmlFor="image">JPEG, PNG or WebP (up to 4 MB)</label><input id="image" type="file" accept="image/jpeg,image/png,image/webp" disabled={busy} onChange={e=>setFile(e.target.files?.[0] || null)}/><button disabled={busy}>{busy?'Generating…':'Generate metadata'}</button></form>
    {error && <p role="alert">{error}</p>}
    {metadata && <section aria-live="polite"><h2>{metadata.title}</h2><p>{metadata.description}</p><ul>{metadata.keywords.map(k=><li key={k}>{k}</li>)}</ul><button onClick={download}>Export JSON</button></section>}
  </main>;
}
