# Entrega — Lavanderia Familiar Jaraguá

## Análise e reaproveitamento

A base foi analisada antes das alterações: dados, componentes, estilos, vídeos, fontes, scripts, metadados, configuração de build e documentação. Ela já tinha React 19, TypeScript estrito, Vite, Tailwind 4 e pnpm com lockfile. Sua conversão era centrada no WhatsApp, com serviços, galeria, processo, institucional, avaliações e contato.

Foram mantidos o histórico Git, a estrutura técnica, os componentes como pontos de entrada, fontes locais, fluxo comercial e seleção de vídeo por proporção. A lógica original de autoplay, mudo, loop, playsInline, poster, falha e prefers-reduced-motion foi preservada. Nenhum arquivo de public/hero foi alterado.

O trabalho visual concentrou-se nas seções abaixo da hero, antes marcadas por serviços em cartões repetidos, galeria com carrossel/lightbox, mascote, símbolos genéricos e avaliações com pouca hierarquia. Foram removidas funções, estilos e imagens que deixaram de ser utilizadas.

## Direção de arte

Identidade com confiança alta, baseada no logo e nos dados fornecidos. Azul-marinho #14264A, azul comercial #075CA8, azul #168DCC, azul muito claro #EAF5FC, branco e neutros. Vermelho e verde aparecem na marca. Tokens centralizados em src/style.css. Manrope local para títulos e corpo.

As referências orientaram a fotografia integrada à composição, assimetria, fundos alternados e uso de espaços em branco. Serviços combinam fotografia grande e textos sem caixas. Coleta tem cesto recortado sobre forma orgânica. O processo usa linhas e números; o institucional destaca 17 anos sem inventar data de fundação. A chamada final combina texto lateral e fotografia.

Na hero foram considerados texto lateral e texto centralizado inferior. A composição lateral preserva a camiseta como foco do vídeo e mantém a headline existente. No celular, texto acima da camiseta e ações próximas da base. Conforme correção solicitada pelo cliente, não há camada branca, gradiente, filtro ou efeito sobre o vídeo.

## Avaliações

Reconstrução editorial: título e nota 5,0 com 272 avaliações, relato completo de Airton em destaque, fotografia ilustrativa e os relatos completos de Cristiana e Jenifer separados por linhas. As três avaliações mantêm texto, autoria e sentido fornecidos, inclusive emoji original. Nenhuma data relativa, avatar pessoal, relato fictício ou carrossel. No celular, a sequência é título, nota, relato principal, foto, demais relatos e link do Google Maps.

## Mobile e acessibilidade

Composições específicas para celular, tamanhos fluidos, menu com foco inicial, Escape, ciclo de Tab e retorno ao botão, navegação por âncoras, link para pular conteúdo, estados de foco e áreas de toque. O atalho de WhatsApp fica oculto na hero e permanece no canto inferior direito após a rolagem, respeitando a área segura do celular. O link abre diretamente na mesma aba, sem depender de pop-up; não há reposicionamento contínuo durante a rolagem. Não há setas visíveis. A preferência por menos movimento elimina o vídeo e mantém o poster.

## Dados e identidade digital

Contatos, endereço, serviços, horários, mensagens e avaliações ficam em src/data/business.json. Todos os CTAs de WhatsApp usam 5547989066258 com mensagem codificada; links por serviço têm mensagem específica. Google Maps usa busca por nome e endereço, sem identificador inventado. Telefone e Instagram são funcionais.

Logo transparente aprovado, variantes de cabeçalho/rodapé, favicons, ícones de app, manifesto e OG Image própria. Metadados pt-BR, Open Graph, Twitter Card e Schema.org DryCleaningOrLaundry. Sem marcação de avaliações para estrelas de pesquisa. Nenhum domínio foi presumido.

## Verificação

Executados: instalação com pnpm install --frozen-lockfile --ignore-scripts; pnpm build; pnpm lint; node scripts/checks.cjs; validação de vídeo com node scripts/validate-interface.cjs; validação completa com node scripts/validate-site.cjs. Resultados finais e limites constam do relatório de entrega da conversa.

O teste da hero cobre 12 cenários, incluindo desktop/mobile, proporções quadrada e horizontal de celular, loop observado, mudança de orientação e de preferência de movimento, falha de rede, autoplay recusado e carregamento pendente. O teste de página cobre 320, 360, 375, 390, 430, 768, 1024, 1280, 1440 e 1920 px, além de âncoras, WhatsApp, depoimentos, imagens, foco e alvos de toque. Capturas desktop/mobile e da seção de avaliações foram inspecionadas visualmente. As capturas e JSON ficam fora do repositório.

Não houve teste em aparelhos físicos, medição Lighthouse, auditoria formal WCAG nem comprovação de resposta humana nos canais externos. Links foram validados como destinos; nenhuma mensagem foi enviada.

## Pendências comerciais e publicação

- Definir a URL pública real e configurar PUBLIC_SITE_URL antes da hospedagem para URLs sociais absolutas e canonical.
- A captura enviada confirma terça a sexta 8h30–18h30, sábado 8h–12h e domingo fechado. Segunda-feira mantém 8h30–18h30 do briefing; falta confirmação adicional desse dia. Os dados estruturados incluem apenas terça a sábado confirmados e não afirmam o horário de segunda.
- Nota, quantidade de avaliações, 17 anos e coleta gratuita às terças e sextas seguem dados fornecidos pelo cliente. A disponibilidade por endereço deve ser combinada no WhatsApp. Não há atualização automática desses dados.
- As fotografias adicionais são ilustrativas. Uma eventual fotografia institucional deve ser fornecida pela empresa.

O destino Git autorizado é exclusivamente https://github.com/lezkwq/lavanderiafamiliar.git, branch main, sem force push. Nenhum deploy foi solicitado ou realizado.
