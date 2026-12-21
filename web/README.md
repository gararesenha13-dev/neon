# Neon (versão web, Three.js)

Versão jogável no navegador do jogo, feita pelo Claude. Mundo aberto estilo GTA com tiroteio: ilha com bairros, personagem animado, armas, carros, avião, polícia com nível de procurado, missões, casas com interior e assalto.

As pastas `src/`, `assets/` e `docs/` da raiz são do Grok (esboços em Godot). Esta pasta `web/` é independente e não mexe em nada delas.

## Como rodar
1. `pip install pillow`
2. `python3 web/tools/build.py` (baixa os modelos livres e gera `web/index.html`, uns 13 MB)
3. Abra `web/index.html` no navegador (Chrome ou Edge). Precisa de internet só para carregar o Three.js.

## Controles
WASD mover, Shift correr, Espaço pular, E interagir (entrar em carro, casa, falar, assaltar), 1 a 9 trocar de arma, clique ou F atirar, R recarregar, H kit médico, V colete, Esc pausa, M mapa.

## Como editar
O código fica em `web/src/`, em arquivos pequenos por assunto, juntados em ordem alfabética pelo `build.py`:
- `00_cabecalho.html` CSS e HTML da interface
- `10` a `15` mundo: terreno, ruas, prédios, pontes, árvores e modelos de arma feitos em código
- `20` a `24` jogo: personagens, armas, veículos, polícia, missões, loop principal, controles
- `30_camera.js` câmera e laço de renderização

Os modelos 3D não ficam no repositório. `web/tools/assets.json` diz de qual repositório livre cada um vem, e o `build.py` baixa. Créditos e licenças em `web/CREDITOS.md`.

## Regras
Puxe antes de editar, faça commits claros e prefira arquivos novos a apagar os existentes. Depois de mudar o código, rode o `build.py` para testar.
