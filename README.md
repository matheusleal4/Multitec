# Site FULANS · Assistência técnica em informática

Site de uma página, responsivo, em HTML, CSS e JavaScript puros (sem instalar nada).

## Como ver o site

Abra o arquivo `index.html` no navegador. Para publicar, envie a pasta inteira para uma hospedagem
(Netlify, Vercel, GitHub Pages, Hostinger etc.). No Netlify basta arrastar a pasta para o painel.

## O que editar (e onde)

| O que mudar | Onde |
|---|---|
| WhatsApp, Instagram, e-mail, endereço, horário | `js/config.js` |
| Planos (nomes, preços, benefícios) | `js/config.js` |
| Opções do formulário de agendamento | `js/config.js` |
| Textos das seções (serviços, passos, títulos) | `index.html` |
| Cores | `css/style.css`, bloco `:root` no topo |
| Logo | `assets/img/` (troque os PNGs mantendo os nomes) |

**Importante:** os valores de contato e os planos que vêm no `config.js` são exemplos.
Troque o número de WhatsApp (formato `5571999999999`, com 55 + DDD) antes de publicar.

## Como funciona o agendamento

O formulário não usa servidor: ao enviar, ele abre o WhatsApp da loja com a mensagem pronta
(nome, equipamento, problema, dia e período). Assim os pedidos chegam direto no seu celular.

## Estrutura

```
index.html
css/style.css
js/config.js      <- dados da loja e planos
js/main.js        <- comportamento do site
assets/img/       <- logos e ícones (PNG com fundo transparente)
```

## Logos

- `logo-white.png` / `logo-black.png`: logo completo, sem fundo (use a branca em fundo escuro).
- `cat-white.png` / `cat-black.png`: só o gato.
- `favicon.png`, `icon-192.png`, `icon-512.png`: ícones do site.

## Ícones de WhatsApp e Instagram

Vêm da biblioteca Font Awesome, carregada por link no `<head>` do `index.html`
(precisa de internet). Para funcionar sem depender de CDN, baixe a biblioteca e aponte o link para o arquivo local.

## Fontes

Space Grotesk e Inter, do Google Fonts (também por link no `<head>`).
