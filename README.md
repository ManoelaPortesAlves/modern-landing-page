# Modern Landing Page

Estudo de landing page em Next.js, TypeScript e Framer Motion, com seções reutilizáveis e imagens locais.

## O que está implementado

- Navegação para seções reais da página.
- Links de código dos projetos, sem o placeholder seuusuario.
- Parallax respeitando a preferência de movimento reduzido.
- Imagens com sizes e estados de foco visíveis.

## Executar

Node.js 22 para as ferramentas JavaScript.

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. Use outra porta se já houver uma aplicação em execução.

## Verificação

```sh
npm run typecheck
npm run build
```

[Notas da revisão e limites de validação](REVIEW.md).

## Escopo e decisões

- Animações e organização de componentes são demonstráveis; não há benchmark publicado que sustente uma promessa de performance.
- O projeto foi migrado para Next.js 16.5.3 após a auditoria identificar problemas sem correção na versão 14. React 18 permanece compatível nesta versão, com aviso de depreciação do framework.
- Não há API, autenticação ou persistência de dados.
