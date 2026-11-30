# site-vendas

Apresentação navegável da **AUVP Escola**. É um arquivo único, `index.htm`,
com as imagens, vídeos e logos ao lado. Não tem build nem dependência: basta
abrir o `index.htm` no navegador.

Navegação: setas `←` `→` entre seções, `H` ou `Esc` para a Home. O menu lateral
abre pelo ícone ☰ no canto superior esquerdo (basta passar o mouse); as teclas
de 1 a 9 levam direto a cada seção, na ordem do menu. O guia em PDF pode ser
baixado pelo menu lateral, em duas versões.

## PDF de download

O guia existe em duas versões, iguais em tudo menos na última página:

| No menu lateral | Arquivo | Página 10 |
| --- | --- | --- |
| Baixar PDF · WhatsApp | `AUVP Escola.pdf` | QR code e botão para o WhatsApp |
| Baixar PDF · Formulário | `AUVP Escola - Formulario.pdf` | botão para o formulário (`form.auvp.com.br`, com UTMs `PDF_vendas` / `link` / `organico`), sem QR code |

As duas baixam com o nome `AUVP Escola.pdf`. A versão do formulário é feita a
partir do PDF sem o QR code (o do commit `b9a43b5`), com dois carimbos na
página 10: o ícone do WhatsApp do botão é coberto por um ícone de formulário
(`pdf/icone-formulario.htm`) e o botão ganha o link:

```powershell
$form = "https://form.auvp.com.br/to/DSo4JgH8?utm_source=PDF_vendas&utm_medium=link&utm_campaign=organico"
cmd /c 'git show "b9a43b5:AUVP Escola.pdf" > "AUVP Escola - Formulario.pdf"'
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --no-pdf-header-footer "--print-to-pdf=$env:TEMP\ic.pdf" "$PWD\pdf\icone-formulario.htm"
node pdf/carimba.js "AUVP Escola - Formulario.pdf" "$env:TEMP\ic.pdf" 10 70.5 98.5 "$form@51,86,295,126"
```

Mudanças nas outras páginas precisam ser feitas nos dois arquivos.

O `AUVP Escola.pdf` (10 páginas, visual escuro) veio pronto do site-vendas-v2
e **não tem a fonte completa neste repositório**. Só a página 3, a do
ecossistema, tem fonte: `pdf/ecossistema.htm`. Ela é impressa sozinha e
trocada dentro do PDF, sem mexer nas outras páginas (o índice da página 2
continua levando até ela).

Para mudar o ecossistema, edite `pdf/ecossistema.htm` e rode no PowerShell, a
partir da pasta do repositório:

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --no-pdf-header-footer --virtual-time-budget=15000 "--print-to-pdf=$env:TEMP\eco.pdf" "$PWD\pdf\ecossistema.htm"
npm i --no-save --prefix "$env:TEMP\pdflib" pdf-lib@1.17.1
$env:NODE_PATH = "$env:TEMP\pdflib\node_modules"
node pdf/troca-pagina.js "AUVP Escola.pdf" "$env:TEMP\eco.pdf" 3
```

**QR code do WhatsApp (página 10):** um cartão branco ao lado do botão "Quero
fazer parte da AUVP", feito em `pdf/qrcode-fechamento.htm` (imagem em
`pdf/img/qrcode-whatsapp.png`) e carimbado por cima da página pelo
`pdf/carimba.js`. O botão e o cartão abrem o mesmo link do WhatsApp. O carimbo
soma à página: para trocar o QR, parta do PDF sem ele (o do commit anterior ao
"PDF ganha QR code do WhatsApp") ou o cartão novo fica por cima do antigo.
Com o pdf-lib no `NODE_PATH`, como acima:

```powershell
$wa = "https://wa.me/556234139882?text=Conferi%20a%20apresenta%C3%A7%C3%A3o%20da%20AUVP%20Escola%20e%20quero%20saber%20como%20fazer%20parte%21"
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless --no-pdf-header-footer --virtual-time-budget=15000 "--print-to-pdf=$env:TEMP\qr.pdf" "$PWD\pdf\qrcode-fechamento.htm"
node pdf/carimba.js "AUVP Escola.pdf" "$env:TEMP\qr.pdf" 10 444 86 "$wa@444,86,544,190" "$wa@51,86,295,126"
```

O `pdf/guia-auvp-escola.htm` (e o `AUVP Escola - 2026.pdf` gerado dele) é a
versão anterior do guia, em fundo claro. O site não aponta mais para ele.

## Versões

| Versão | Onde está | Commit |
| --- | --- | --- |
| **V1** — snapshot de 16/09/2026 | branch `v1` | `8faf9a8` |
| Em desenvolvimento | branch `main` | segue adiante |

A branch **`v1`** é um ponto de retorno congelado, guardado antes da rodada de
mudanças seguinte. Ela não recebe commits: todo trabalho novo vai para a `main`.

### O que a V1 contém

- **11 seções**: Home, Quem somos nós?, O Ecossistema AUVP, A Escola, Dinâmica
  das aulas, Módulos do treinamento, Materiais de apoio, Ferramentas, Lives
  comunidade e app, Calculadoras e Boas-vindas.
- **Ecossistema** com os 7 produtos em anel, o card da Escola em destaque e os
  cards abrindo como painel, com a logo do produto.
- **Calculadoras** com as quatro em destaque em cards dourados de cor cheia,
  cada uma com link próprio.
- **Cronograma** com 12 módulos.
- **Logos dos produtos vetorizadas**, sem depender de fonte instalada na
  máquina de quem abre.

### Como voltar à V1

Para só olhar, sem mexer em nada:

- No GitHub, trocar a branch para `v1` e abrir o `index.htm`.
- Ou baixar tudo pronto:
  <https://github.com/ProdutosAUVP/site-vendas/archive/refs/heads/v1.zip>

Com o repositório na máquina:

```bash
git fetch origin
git checkout v1        # olhar a V1
git checkout main      # voltar para a versão em desenvolvimento
```

Para trazer a V1 inteira de volta como versão corrente, criando um commit que
desfaz tudo que veio depois — sem apagar o histórico:

```bash
git checkout main
git rm -rq --ignore-unmatch .   # tira o que existe hoje
git checkout origin/v1 -- .     # traz tudo que a V1 tinha
git commit -m "Volta a apresentação para a V1"
```
