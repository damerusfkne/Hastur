# Hastur — Suporte de Informática

Site institucional de suporte técnico especializado em software e sistemas, com atendimento em Manaus a domicílio ou no local mediante agendamento.

## Recursos

- identidade visual inspirada no Rei de Amarelo;
- catálogo com 24 serviços de software;
- atendimento e triagem por IA 24 horas;
- integração direta com WhatsApp;
- layout responsivo para computadores e celulares;
- rota segura de atendimento em `api/chat.js`;
- configuração pronta para implantação na Vercel.

## Desenvolvimento local

Requer Node.js 20 ou superior.

```bash
npm install
npx vercel dev
```

Para usar a IA localmente, copie `.env.example` para `.env.local` e preencha `AI_GATEWAY_API_KEY`. Nunca publique o arquivo `.env.local`.

## Validação

```bash
npm run check
```

## Implantação

O projeto está preparado para a Vercel. Em uma implantação vinculada à Vercel, a rota de IA pode usar a autenticação OIDC fornecida pela plataforma.

## Atendimento

- WhatsApp: `(92) 99312-5244`
- Local: Rua Rio Caçador, 03 — somente com agendamento
- Modalidades: a domicílio, no local ou suporte remoto

> A Hastur trabalha exclusivamente com software e sistemas. Não realiza reparos físicos, troca de peças, solda ou conserto eletrônico.
