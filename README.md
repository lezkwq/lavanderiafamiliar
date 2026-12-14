# Lavanderia Familiar Jaraguá

Site institucional de página única em React 19, TypeScript, Vite 7 e Tailwind CSS 4. Layout editorial, fontes locais e mídia local. Sem serviços externos para renderizar a página.

## Rodar

Requer Node.js 22.12+ (testado com 24.22.3) e pnpm.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm dev
pnpm build
pnpm lint
```

Abra a URL local exibida pelo Vite. A pasta dist/ já era versionada na base e é mantida atualizada. Nenhum deploy é executado por estes comandos.

## Organização

- src/data/business.json: contatos, endereço, serviços, horários, textos de WhatsApp e avaliações fornecidos pelo cliente.
- src/data/contact.ts: links de WhatsApp com mensagens codificadas e navegação.
- src/HeroBreeze.tsx: seleção exclusiva de vídeo por proporção da tela, poster, tratamento de falha e preferência por menos movimento.
- src/HeroInterface.tsx: cabeçalho, logo oficial transparente aprovado, menu com foco e teclado e headline original.
- src/ServicesSection.tsx: credibilidade e serviços confirmados.
- src/WorkGallery.tsx: coleta e entrega; nome de componente preservado da base.
- src/HowItWorks.tsx: quatro etapas comerciais, sem promessas técnicas não confirmadas.
- src/FinishingSections.tsx: institucional, avaliações editoriais, CTA final, contato e rodapé.
- src/style.css: tokens de cor, tipografia Manrope, composição e todas as regras responsivas.
- public/: mídia, Manrope com licença SIL OFL, logo, favicons e OG Image.

Os quatro arquivos de public/hero/ foram preservados byte a byte. Não há filtro nem camada branca sobre o vídeo. O vídeo é conceitual; não representa instalações da empresa.

## Testes

```sh
node scripts/checks.cjs
# Com pnpm dev em outro terminal:
node scripts/validate-interface.cjs
node scripts/validate-site.cjs
```

Os testes de navegador usam Playwright e Chrome. Pode-se apontar PLAYWRIGHT_MODULE e CHROME_PATH para a instalação local; o fallback existente é específico do ambiente de desenvolvimento. QA_OUTPUT_DIR controla a pasta das capturas e relatórios (por padrão, ../../outputs, fora do repositório). HERO_TEST_URL altera a URL de teste.

O primeiro teste cobre vídeo, loop, orientação, preferência por menos movimento, falhas, carregamento e menu. O segundo cobre dez larguras de 320 a 1920 px, overflow, imagens, textos reais, links, áreas de toque e foco do menu. Não há envio de mensagens durante os testes.

## Identidade e imagens

As fontes e imagens finais estão prontas. Os scripts build-brand-icons.cjs e build-og.cjs são opcionais e precisam de sharp (ou SHARP_MODULE). Não são necessários para instalar nem compilar o site. Veja docs/IMAGENS.md para origens e prompts completos.

## URL pública e SEO

Nenhum domínio foi presumido. Depois de definir o endereço real, execute com a variável PUBLIC_SITE_URL configurada:

```sh
node scripts/sync-business-seo.cjs
pnpm build
```

Isso gera canonical, og:url, URL absoluta da OG Image e URL no Schema.org. Sem essa variável, canonical e og:url são omitidos e a imagem social usa caminho local, ainda pendente para compartilhamento público. Não há marcação de estrelas de avaliações.

Nota 5,0, 272 avaliações e 17 anos são dados fornecidos pelo cliente, sem atualização automática. A captura confirma terça a sexta 8h30–18h30, sábado 8h–12h e domingo fechado; segunda-feira usa o horário do briefing e aguarda confirmação adicional. Consulte docs/ENTREGA.md.
