# Guia de Performance - Neon

Objetivo: rodar bem em dispositivos médios (estilo Free Fire).

## Regras
- Usar modelos low-poly sempre que possível (Kenney / Quaternius)
- LODs nos prédios e veículos
- Occlusion Culling ativado
- Texturas em 1K ou 2K no máximo
- Object pooling para projéteis e efeitos
- Evitar muitas luzes dinâmicas (usar baked + neon emissive)
- Draw calls baixos

## Meta de FPS
- 60 FPS em dispositivos médios
- 30 FPS mínimo em aparelhos fracos
