export async function svgToPngDataUrl(svgEl: SVGSVGElement, scale = 4): Promise<string> {
  const xml = new XMLSerializer().serializeToString(svgEl);
  const svg64 = btoa(unescape(encodeURIComponent(xml)));
  const image64 = `data:image/svg+xml;base64,${svg64}`;
  const img = new Image();
  const load = await new Promise<HTMLImageElement>((resolve) => { img.onload = () => resolve(img); img.src = image64; });
  const canvas = document.createElement('canvas');
  canvas.width = svgEl.clientWidth * scale; canvas.height = svgEl.clientHeight * scale;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(load, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/png');
}

export async function downloadPngFromSvg(svgEl: SVGSVGElement, filename = 'qr.png') {
  const url = await svgToPngDataUrl(svgEl);
  const a = document.createElement('a'); a.href = url; a.download = filename; a.click();
}

export async function downloadSimplePdf(svgEl: SVGSVGElement, profile: { name: string; id: string; }): Promise<void> {
  const url = await svgToPngDataUrl(svgEl, 4);
  const img = new Image();
  await new Promise<void>((res)=>{ img.onload = () => res(); img.src = url; });
  const canvas = document.createElement('canvas');
  canvas.width = 600; canvas.height = 800; const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#ffffff'; ctx.fillRect(0,0,600,800);
  ctx.fillStyle = '#000000'; ctx.font = 'bold 24px Arial'; ctx.fillText('TourGuard Digital ID', 30, 40);
  ctx.font = '16px Arial'; ctx.fillText(`Name: ${profile.name}`, 30, 80); ctx.fillText(`ID: ${profile.id}`, 30, 110);
  ctx.drawImage(img, 30, 150, 300, 300);
  const pdfData = canvas.toDataURL('image/png');
  const a = document.createElement('a'); a.href = pdfData; a.download = 'TourGuard_ID.png'; a.click();
}
