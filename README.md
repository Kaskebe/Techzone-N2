# TechZone N2

Projeto acadêmico de Construção Web sobre componentes, manutenção, montagem e diagnóstico de computadores. A N2 amplia as três páginas da N1 e usa componentes do Bootstrap em seis páginas interligadas. O objetivo é praticar HTML semântico, responsividade e interatividade em um site estático.

[Repositório TechZone N2 no GitHub](https://github.com/Kaskebe/Techzone-N2)

## Execução local

Extraia o ZIP e abra `index.html` no navegador. Para simular a hospedagem, abra o terminal na pasta que contém esse arquivo. O comando abaixo inicia o servidor.

```sh
python -m http.server 8000
```

Abra `http://localhost:8000/`. O site usa caminhos relativos e tem os arquivos do Bootstrap, a fonte e as fotos na própria pasta. O vídeo do YouTube e o iframe de exemplo usam conexão externa.

## Tecnologias e arquivos

HTML5, CSS3, JavaScript e Bootstrap **5.3.9**. A versão solicitada foi confirmada no jsDelivr. O CSS personalizado é carregado depois de `css/bootstrap.min.css`. O arquivo `js/bootstrap.bundle.min.js` inclui Popper para posicionar Dropdowns e Tooltips.

```text
index.html           Página inicial
componentes.html     Guia de peças e tabela
contato.html         Formulário demonstrativo
manutencao.html      Manutenção preventiva
montagem.html        Compatibilidade e configurações
diagnostico.html     Sintomas e indicadores de exemplo
css/                 Bootstrap, licença e estilo do TechZone
js/                  Bootstrap com Popper e interações do TechZone
imagens/             Fotos locais em WebP
fontes/              Inter e licença OFL
.nojekyll            Publicação estática no GitHub Pages
LEIA-ME.txt          Documento original da N1
```

## As seis páginas

| Página | O que estudar ou demonstrar |
| --- | --- |
| **Início** | Carrossel de hardware, manutenção e montagem, Cards de componentes, dica dinâmica e vídeo. |
| **Componentes** | CPU, RAM e GPU, tabela comparativa e seletor que sugere assuntos para estudar. |
| **Contato** | Formulário com máscaras de CPF e telefone, validação local e iframe externo. Os dados do formulário permanecem no navegador durante a demonstração. |
| **Manutenção** | Limpeza, pasta térmica, temperaturas, cuidados com o gabinete e Modal com checklist. |
| **Montagem** | Compatibilidade, prioridades de compra e perfis básico, intermediário e gamer. |
| **Diagnóstico** | Cinco sintomas, Dropdown com atalhos, Modal com etapas de verificação e barras fictícias. |

## Checklist do professor

| Nº | Requisito | Onde conferir | Situação |
| --- | --- | --- | --- |
| 1 | Três páginas novas e navegação atualizada | `manutencao.html`, `montagem.html`, `diagnostico.html` e Navbar dos três HTML originais | Implementado |
| 2 | Carousel com três imagens, legendas, setas e indicadores | `index.html`, `imagens/`, `css/estilo.css` | Implementado |
| 3 | Navbar, Button Group, menu móvel, página atual e tema | Navbar dos seis HTML e `js/script.js` | Implementado |
| 4 | Grid System com `container`, `row`, `col`, `col-md-*` e `col-lg-*` | Seis HTML. Exemplos nos Cards e no formulário de `contato.html` | Implementado |
| 5 | Três ou mais Cards com imagem, título e descrição | `index.html`, `manutencao.html`, `montagem.html` e `imagens/` | Implementado |
| 6 | Modal acionado por botão | `manutencao.html` e `diagnostico.html` | Implementado |
| 7 | Tooltips inicializados por JavaScript | `componentes.html`, `manutencao.html`, `montagem.html`, `diagnostico.html` e `js/script.js` | Implementado |
| 8 | Progress Bar Labels com percentuais demonstrativos | `diagnostico.html` e `css/estilo.css` | Implementado |
| 9 | Dropdown e adaptação de Explorar | Navbar dos seis HTML, menu de sintomas em `diagnostico.html` e bundle local | Implementado |
| 10 | Publicação no GitHub Pages com verificação | `index.html` na raiz, `.nojekyll` e caminhos relativos | Aguardando acesso de escrita e verificação pública |

## Como explicar o Bootstrap na apresentação

- **Navbar e Button Group**. A Navbar concentra a navegação e recolhe o menu em telas menores. O Button Group agrupa os guias e, em Montagem, os atalhos para as três configurações.
- **Grid System**. O `container` limita a largura, a `row` cria a linha e as colunas mudam de largura nos pontos `md` e `lg`. Mostre o formulário em duas larguras para ver a diferença.
- **Carousel e Cards**. Mostre as setas e os indicadores do carrossel. Depois, abra um Card da seção Comece por aqui para ver como imagem, título, texto e link se organizam.
- **Modal e Dropdown**. Abra um checklist e feche com Esc. Use o menu de sintomas para ir diretamente a uma seção de Diagnóstico.
- **Tooltip e Progress Bar**. Passe o ponteiro ou use Tab sobre uma sigla para ler a definição. Em Diagnóstico, a largura da barra representa a porcentagem escrita nela. Os quatro valores são exemplos fixos.
- **Tema**. O JavaScript altera `data-bs-theme` e guarda a preferência no navegador com a chave `techzone-tema`, usada na N1.

## Testes

A navegação, o carrossel, os Cards, os dois modais, os Tooltips, os Dropdowns, as barras, os temas e as validações originais foram testados com Chromium em 375 px, 768 px e 1440 px. A checagem incluiu caracteres de CPF inválidos, CPF com dígito verificador incorreto e telefones de 10 ou 11 dígitos. As seis páginas carregaram os recursos locais em um subdiretório, como no GitHub Pages. O axe-core verificou critérios automatizáveis de acessibilidade em 375 px e 1440 px, nos dois temas.

O vídeo original do YouTube depende da rede e do provedor. O player abriu, mas a rede de teste bloqueou um recurso externo e a reprodução não pôde ser confirmada.

## GitHub Pages

A fonte de publicação é a raiz da branch `main`. Para habilitar manualmente no repositório autorizado, abra **Settings → Pages**, selecione **Deploy from a branch**, escolha **main** e **/(root)** e clique em **Save**. Aguarde o deploy e use **Visit site** para conferir o endereço fornecido pelo GitHub. Abra as seis páginas e confirme que os arquivos locais carregam no caminho do projeto.

Se você recebeu o arquivo `TechZone_N2.bundle`, pode usá-lo para importar a branch com os commits da N1 e da N2. No clone do repositório, substitua `CAMINHO_DO_BUNDLE` pelo local em que baixou o arquivo. Em seguida, importe e publique o histórico com os comandos abaixo.

```sh
git fetch "CAMINHO_DO_BUNDLE" refs/heads/feature/techzone-n2:refs/heads/feature/techzone-n2
git push origin feature/techzone-n2
git switch main
git merge --ff-only feature/techzone-n2
git push origin main
```

## Créditos e licenças

Fotos recortadas, redimensionadas e salvas em WebP sob a [licença Pexels](https://www.pexels.com/license/).

| Arquivo | Crédito |
| --- | --- |
| `hardware.webp` | [Andrey Matveev](https://www.pexels.com/photo/high-performance-pc-build-with-gigabyte-components-28824342/) |
| `limpeza.webp` | [Anete Lusina](https://www.pexels.com/photo/crop-unrecognizable-man-cleaning-computer-system-unit-4792719/) |
| `montagem.webp` | [Anete Lusina](https://www.pexels.com/photo/crop-faceless-man-inputting-cables-in-system-unit-4792727/) |
| `cpu.webp` | [Alexandre P. Junior](https://www.pexels.com/photo/close-up-of-a-ryzen-cpu-on-motherboard-33798628/) |
| `ram.webp` | [Athena Sandrini](https://www.pexels.com/photo/two-white-hyperx-ram-stick-2582928/) |
| `gpu.webp` | [Nana Dua](https://www.pexels.com/photo/black-and-silver-graphic-cards-4573596/) |
| `resfriamento.webp` | [Anete Lusina](https://www.pexels.com/photo/close-up-of-a-computer-s-cooling-system-components-31854229/) |
| `gamer.webp` | [Muhammad Faheem Hayat](https://www.pexels.com/photo/high-performance-gaming-pc-with-led-cooling-38181602/) |

A ilustração SVG e o ícone da marca vieram da N1. As licenças do Bootstrap e da fonte Inter acompanham seus arquivos em `css/` e `fontes/`.
