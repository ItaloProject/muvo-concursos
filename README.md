# Muvo Concursos

Guia de concursos com treino de questões — web, Android e iOS.

Stack: **React Native + Expo + Bun**, identidade visual **MUVO** (Funnel Display + DM Sans, monócromo editorial).

## Rodar

```bash
bun install
bun start          # QR Expo Go / emulador
bun run web        # navegador
bun run android
bun run ios        # macOS
```

## Fluxo

1. Home com concursos e guias
2. Detalhe do edital (etapas, dicas, matérias)
3. Escolha de modo: **padrão** ou **jogo**
4. Sessão de questões + resultado (acerto, streak, XP)

## Estrutura

- `app/` — rotas Expo Router
- `src/theme` — tokens MUVO
- `src/data` — concursos e questões (mock local)
- `src/components/quiz` — modos padrão e jogo
- `assets/brand` — lockups Muvo
