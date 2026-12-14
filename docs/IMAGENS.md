# Imagens e identidade

## Origem e uso

- `familiar-logo-original.png`: arquivo oficial fornecido pelo cliente, preservado como referência.
- `familiar-logo-transparent-approved.png`: extração com transparência criada com a ferramenta de imagem integrada e aprovada explicitamente pelo cliente nesta conversa. O site utiliza esta versão, com corte das margens transparentes e redimensionamento.
- `public/brand/familiar-header.png`, `familiar-footer.png` e `familiar-logo.png`: versões locais otimizadas do arquivo transparente aprovado, mantendo alpha.
- `public/icons/familiar-*.png` e `public/favicon.ico`: elemento curvo inferior extraído da versão aprovada, sem criar um símbolo novo. Tamanhos 16, 32, 48, 180, 192 e 512 px. O PNG de 180 px é o apple-touch-icon.
- `public/brand/familiar-og.jpg`: peça própria de compartilhamento, 1200 × 630 px, montada com o logo aprovado, tipografia e a fotografia ilustrativa de tecidos. Não é captura de tela.
- `public/images/cesto.webp`: fotografia conceitual gerada, com alpha, de toalhas e edredom em cesto. Usada na coleta e na chamada final.
- `public/images/tecidos.webp`: fotografia conceitual gerada de edredom, manta e tapete. Usada nos serviços e na OG Image.
- `public/images/cortinas.webp`: fotografia conceitual gerada de camisa e cortinas. Usada na composição de avaliações.
- `public/hero/desktop.mp4`, `mobile.mp4`, `desktop.webp`, `mobile.webp`: mídia existente preservada byte a byte. Não foi recomprimida nem substituída.
- `public/fonts/manrope-latin.woff2`: fonte local existente com licença SIL Open Font License, mantida junto ao arquivo.

As três fotografias foram geradas pela ferramenta integrada `image_gen`, em modo padrão, para este projeto. Não representam equipe, fachada, instalações ou peças reais de clientes. Isso é indicado nos textos alternativos e no rodapé. Não há hotlinks de imagens nem dependência de URLs temporárias.

## Prompts finais de geração

### Cesto — product-mockup, fundo transparente

> Use case: product-mockup. Asset type: laundry website editorial cutout. Create a photorealistic studio still life of an inviting tall stack of folded plush towels and soft duvet, ivory white and pale icy blue, a loosely folded blue linen towel draped naturally down one side, sitting in a small natural wicker laundry basket. Three-quarter view, premium editorial photography, soft window lighting, highly tactile fibers. Entire object visible with generous transparent space around it, grounded soft subtle shadow. No text, logos, people, detergent, washing machines, or decorative bubbles. This is conceptual service imagery, not an actual business photo. Portrait-ish square composition.

### Tecidos — photorealistic-natural

> Use case: photorealistic-natural. Asset type: laundry website service editorial photography. Photorealistic close composition of a soft white cotton duvet folded over a pale blue knitted blanket on a sunlit white bed, textured ivory wool rug entering the foreground, sheer white curtain on left, cool blue shadows and fresh morning light. Cropped study of textile textures, no entire room, no people, no lettering, no logos, no furniture beyond the bed edge. Restrained navy, ice blue and white palette, sophisticated catalog photography, horizontal 3:2 composition. Illustrative scene, not an actual laundry business interior.

### Camisa e cortinas — photorealistic-natural

> Use case: photorealistic-natural. Asset type: laundry website reviews photographic composition. Photorealistic editorial still life, freshly washed white shirt hanging from a simple wooden hanger beside soft naturally flowing sheer white curtains in bright diffuse window daylight. Close view focusing on clean fabric and soft folds, pale blue wall behind, a small stack of white and muted blue folded towels in lower foreground. Calm, airy, fresh, intimate domestic comfort. No people, text, logos, bubbles, or washing machines. Vertical 4:5 composition. This is illustrative conceptual textile photography.

### Logo — background-extraction, fundo transparente

> Use case: background-extraction. Edit target: supplied official Lavanderia FAMILIAR logo. Remove ONLY the exterior white background and empty exterior margins, output actual transparency. Preserve exact original lettering, shape, proportions, dark navy/red/green colors, graphic curved stripes, and ALL interior white spaces dividing the stripes and inside the lettering. Do not redesign, re-typeset, straighten, enhance, distort, or replace any part. Faithful original pixel image cutout for official website header.

A extração generativa contém pequenas diferenças em relação ao raster original. A versão foi adotada após o cliente autorizar explicitamente seu uso. O original permanece arquivado.
