# Revisão de engenharia

- Navegação e links de código passam a ter destinos reais.
- Parallax respeita movimento reduzido e imagens possuem sizes.
- Tipos e build verificados; não foram inventadas métricas de performance. A base foi migrada para Next.js 16.5.3 e os fluxos existentes foram preservados.

## Verificação reproduzível

Os comandos do README e do workflow de CI registram o escopo verificado. Build e testes de lógica não substituem validação manual de acessibilidade, implantação, integrações com serviços externos ou revisão de conteúdo. Nenhum segredo foi incluído nas configurações de CI.

## Dependências de execução

Auditoria npm com `--omit=dev` nesta revisão: nenhuma vulnerabilidade conhecida reportada. O resultado é uma consulta ao registro na data da revisão, não uma certificação de segurança.
