# 🌿 CAR Fácil

Assistente de IA para ajudar produtores rurais a entender as pendências do seu imóvel no [Cadastro Ambiental Rural (CAR)](https://car.gov.br) e saber exatamente o que fazer para regularizar — em linguagem simples, sem assessoria técnica paga.

Desenvolvido para o **haCARthon 2026** — hackathon governamental sobre o CAR, promovido por MGI, FBDS, ENAP e Impact Hub Brasil.

---

## O problema

O Brasil tem mais de 8 milhões de imóveis cadastrados no CAR, mas apenas 9% foram validados (CPI, 2025). Quando um imóvel tem pendência, o sistema exibe termos como *"sobreposição de polígono em APP"* ou *"Reserva Legal insuficiente"* sem nenhuma explicação do que isso significa ou o que o produtor precisa fazer. É onde a maioria trava.

## A solução

O produtor informa o número do CAR ou descreve o problema com as próprias palavras. O assistente:

1. Consulta os dados do imóvel
2. Explica cada pendência em linguagem direta
3. Gera um checklist com os passos concretos para resolver

A IA só responde sobre pendências dentro da base de conhecimento curada. Fora do escopo, ela avisa — não inventa.

---

## Stack

- **Next.js 14** (App Router)
- **Tailwind CSS**
- **Google Gemini 2.5 Flash** — motor de IA
- **Supabase** — opcional, degradação graciosa implementada
- **Licença MIT**

---

## Como rodar

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env.local
# Editar .env.local com sua chave do Google AI Studio

# 3. Iniciar em desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

### Variáveis de ambiente

```env
GOOGLE_API_KEY=sua_chave_aqui
USE_CAR_MOCK=true   # usar imóveis de demonstração (sem API real do CAR)
```

> Chave gratuita disponível em [aistudio.google.com](https://aistudio.google.com)

---

## Pendências cobertas (15 tipos)

**Área e vegetação:** Reserva Legal insuficiente, APP não declarada, vegetação nativa não declarada, Área de Uso Restrito não declarada

**Documentação:** área divergente do documento, sem georreferenciamento, documento de posse inválido, CPF inválido, duplicidade de cadastro

**Sobreposições:** sobreposição com outro imóvel, Terra Indígena, Unidade de Conservação, Servidão Administrativa não declarada

**Processo:** retificação pendente há mais de 90 dias, PRA não assinado

---

## Imóveis de demonstração

Com `USE_CAR_MOCK=true`, 10 imóveis fictícios estão disponíveis para teste:

| Número CAR | Município | Bioma |
|---|---|---|
| PA-1234567-ABCD | Santarém PA | Amazônia |
| MT-7654321-EFGH | Sinop MT | Amazônia |
| MG-1111111-IJKL | Uberlândia MG | Cerrado |
| BA-2222222-MNOP | Feira de Santana BA | Caatinga |
| RS-3333333-QRST | Passo Fundo RS | Mata Atlântica |
| AM-4444444-UVWX | Lábrea AM | Amazônia |
| MS-5555555-YZAB | Corumbá MS | Pantanal |
| GO-6666666-CDEF | Rio Verde GO | Cerrado |
| SP-7777777-GHIJ | Ribeirão Preto SP | Mata Atlântica |
| MT-8888888-KLMN | Sorriso MT | Cerrado |

---

## Licença

MIT — use, modifique e redistribua livremente.

A estrutura da base curada de conhecimento e os prompts estão publicados junto com o código para facilitar adaptações por outros estados e países.
