/* Carimba um PDF de uma página por cima de uma página do "AUVP Escola.pdf"
   e acrescenta links nela, sem mexer no resto do arquivo.

   Usado para o QR code do fechamento (pdf/qrcode-fechamento.htm). Ao
   contrário do troca-pagina.js, este SOMA à página: rodar duas vezes no
   mesmo PDF põe o cartão e os links em dobro.

   Uso (na raiz do repositório, com o pdf-lib no NODE_PATH, ver README):
     node pdf/carimba.js "AUVP Escola.pdf" cartao.pdf <página> <x> <y> [url@x1,y1,x2,y2 ...]
   x e y: canto inferior esquerdo do cartão, em pontos (origem embaixo à
   esquerda, como no PDF). Cada url@retângulo vira uma área clicável.
   Com "-" no lugar do carimbo (e x, y quaisquer), só os links entram. */
const fs = require('fs');
const { PDFDocument, PDFName, PDFString, PDFArray } = require('pdf-lib');

async function main() {
  const [base, carimbo, num, x, y, ...links] = process.argv.slice(2);
  if (!base || !carimbo || !num || x === undefined || y === undefined) {
    throw new Error('uso: node pdf/carimba.js <pdf> <carimbo.pdf> <página> <x> <y> [url@x1,y1,x2,y2 ...]');
  }
  const doc = await PDFDocument.load(fs.readFileSync(base), { updateMetadata: false });
  const ctx = doc.context;
  const pagina = doc.getPage(Number(num) - 1);

  let emb = null;
  if (carimbo !== '-') {
    [emb] = await doc.embedPdf(await PDFDocument.load(fs.readFileSync(carimbo)), [0]);
    pagina.drawPage(emb, { x: Number(x), y: Number(y), width: emb.width, height: emb.height });
  }

  let annots = pagina.node.lookupMaybe(PDFName.of('Annots'), PDFArray);
  if (!annots) { annots = ctx.obj([]); pagina.node.set(PDFName.of('Annots'), annots); }
  for (const l of links) {
    const i = l.lastIndexOf('@');
    const url = l.slice(0, i), rect = l.slice(i + 1).split(',').map(Number);
    if (rect.length !== 4 || rect.some(isNaN)) throw new Error('retângulo inválido: ' + l);
    annots.push(ctx.register(ctx.obj({
      Type: 'Annot', Subtype: 'Link', Rect: rect, Border: [0, 0, 0],
      A: { Type: 'Action', S: 'URI', URI: PDFString.of(url) },
    })));
  }

  fs.writeFileSync(base, await doc.save({ useObjectStreams: false }));
  console.log('página ' + num + ': ' + (emb ? 'cartão de ' + emb.width.toFixed(0) + 'x' + emb.height.toFixed(0) + ' pt em ' + x + ',' + y : 'sem carimbo') + ', ' + links.length + ' links');
}
main().catch(e => { console.error(e.message || e); process.exit(1); });
