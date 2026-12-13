# 3L Set Solver — PWA Mobile

Versão mobile-first do solver de set 18/18 (EU Build) para MapleStory Quanah.

## Como usar

1. Abra o `index.html` em qualquer navegador moderno (Chrome/Safari no celular é ideal).
2. Adicione suas peças 3-line: escolha o slot e toque nas 3 linhas.
3. O “Melhor set” atualiza automaticamente e mostra o que equipar.
4. Modo claro/escuro no botão do topo.
5. Dados salvos localmente (localStorage).

## Instalar como PWA

No celular:
- Chrome Android: menu → “Adicionar à tela inicial” / “Instalar app”.
- Safari iOS: botão Compartilhar → “Adicionar à Tela de Início”.

O service worker permite uso offline básico.

## Arquivos

- `index.html` — app completo
- `manifest.json` + `sw.js` — PWA
- `icons/` — ícones

Feito com Tailwind CSS v4 (CDN) e JavaScript puro.
