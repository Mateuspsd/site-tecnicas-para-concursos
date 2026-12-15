# Site Técnicas para Concursos

Site estático (HTML puro, sem build) com 3 páginas:

- `/` — site institucional
- `/sala-secreta/` — página de vendas da Sala Secreta da Aprovação
- `/metodo-do-gabarito/` — página de vendas do Método do Gabarito

## Publicar na StayCloud
Envie todo o conteúdo desta pasta para a raiz do site (public_html) ou conecte este repositório no deploy da StayCloud. Não há etapa de build.

## Imagens
Os espaços com borda tracejada (`data-picture-slot`) são onde entram as imagens. Coloque os arquivos em `assets/` e troque cada `<div data-picture-slot ...>` por `<img src="assets/arquivo.jpg">`.
