# Restaurante — Trabalho Escolar

Projeto simples para um site de restaurante com POO, GitHub, MongoDB e deploy na Vercel.

Principais passos (resumo):

- Criar branch `staging` e nunca commitar direto na `main`.
- Criar conta no MongoDB Atlas e Data API; configurar `API_URL` e `API_KEY` em `.env` e nas variáveis da Vercel.
- Usar GitHub Issues conforme enunciado (criar Issue #1..#5).

Estrutura inicial criada neste repositório:

```
/public
  index.html
  styles.css
  script.js
app.js
.env.example
.gitignore
package.json
README.md
```

Como rodar localmente (página estática):

1. Abrir `public/index.html` em um navegador (não precisa de servidor para visualizar estático).
2. Para conectar com a Data API do MongoDB, configure `.env` com `API_URL` e `API_KEY`.

Observações importantes:

- Não comite o arquivo `.env` com chaves reais.
- Em Vercel, adicione as mesmas variáveis `API_URL` e `API_KEY` nas Environment Variables.
