# ⚡ UI Generator

> Descreva um componente em linguagem natural. Receba o código React + Tailwind em segundos.

![Demo](https://via.placeholder.com/800x400/0a0a0f/7c6af7?text=UI+Generator+Demo)

## ✨ O que é isso?

Um app web minimalista que usa a **Claude API** para transformar descrições em português (ou inglês) em componentes React + Tailwind prontos para usar — com **preview ao vivo** e **streaming em tempo real**.

**Você escreve:**
> "Um card de produto com imagem, nome, preço em destaque e botão de adicionar ao carrinho"

**A IA gera:**
```jsx
export default function Component() {
  const [added, setAdded] = useState(false);
  return (
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white...">
      ...
    </div>
  );
}
```

E você vê o resultado renderizado **instantaneamente**.

---

## 🚀 Como rodar

### Pré-requisitos
- Uma chave de API da [Anthropic](https://console.anthropic.com)
- Qualquer servidor HTTP local (ou apenas abrir o arquivo)

### Instalação

```bash
git clone https://github.com/seu-usuario/ui-generator
cd ui-generator
```

### Configurar a API key

Abra `index.html` e adicione sua chave. Há duas formas:

**Opção A — Variável no HTML (desenvolvimento local):**
```js
// No script, substitua o fetch headers:
headers: {
  'Content-Type': 'application/json',
  'x-api-key': 'sk-ant-sua-chave-aqui',
  'anthropic-version': '2023-06-01',
  'anthropic-dangerous-direct-browser-access': 'true'
},
```

**Opção B — Backend proxy (recomendado para produção):**
```
/api/generate  →  seu servidor Node/Python que injeta a chave
```

> ⚠️ **Nunca exponha sua API key em produção no frontend.**  
> Para deploy, use um backend simples como proxy (ver `/examples/proxy-server.js`).

### Rodar localmente

```bash
# Com Python
python -m http.server 3000

# Com Node
npx serve .

# Ou simplesmente abrir index.html no browser
```

Acesse `http://localhost:3000`

---

## 🏗️ Arquitetura

```
ui-generator/
├── index.html          # App completo (single-file)
├── README.md
└── examples/
    └── proxy-server.js # Servidor Node para produção
```

O projeto é **intencionalmenente um único arquivo HTML**. Zero dependências para instalar, zero build step. Isso faz parte do ponto — simplicidade radical.

### Como funciona internamente

```
[Usuário digita] 
      ↓
[Prompt montado com system prompt específico]
      ↓
[Streaming da Claude API → tokens chegando em tempo real]
      ↓
[Código exibido com syntax highlight enquanto chega]
      ↓
[Código injetado em um <iframe> com React + Tailwind via CDN]
      ↓
[Preview renderizado ao vivo]
```

### Stack

| Camada | Tecnologia |
|--------|-----------|
| UI | HTML + CSS puro (zero frameworks) |
| IA | Claude Sonnet via Anthropic API |
| Streaming | Server-Sent Events (EventSource / ReadableStream) |
| Preview | `<iframe srcdoc>` + React 18 UMD + Tailwind CDN |
| Highlight | highlight.js |

---

## 🎨 Features

- ✅ **Streaming em tempo real** — você vê o código aparecendo token a token
- ✅ **Preview ao vivo** — componente renderizado instantaneamente após geração
- ✅ **Chips de sugestão** — exemplos para inspirar
- ✅ **Copiar com um clique** — botão de copy no painel de código
- ✅ **Enter para gerar** — Shift+Enter para nova linha
- ✅ **Dark theme** — olhos agradecem
- ✅ **Zero build step** — abre no browser diretamente
- ✅ **Single file** — fácil de entender, fácil de fazer fork

---

## 🤝 Contribuindo

PRs são bem-vindos! Algumas ideias para contribuir:

- [ ] Suporte a múltiplos modelos (GPT-4, Gemini)
- [ ] Histórico de gerações
- [ ] Exportar como projeto Next.js
- [ ] Modo de refinamento iterativo ("deixa o botão mais arredondado")
- [ ] Suporte a componentes com props configuráveis
- [ ] Toggle light/dark no preview

---

## 📄 Licença

MIT — use, fork, mude, distribua à vontade.

---

<div align="center">
  <p>Feito com ♥ por <a href="https://github.com/seu-usuario">@seu-usuario</a></p>
  <p>Se gostou, deixa uma ⭐ — ajuda demais!</p>
</div>
