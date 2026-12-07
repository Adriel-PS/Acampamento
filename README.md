# Inscrição — Acampamento no Sítio

Site estático (HTML5, CSS3 e JavaScript puro) com formulário mobile-first que envia inscrições diretamente para uma planilha do Google Sheets via Google Apps Script.

## 1. Configurar a planilha e implantar o `Code.gs`

1. Crie ou abra uma planilha no **Google Sheets**.
2. Renomeie a aba desejada para **`Inscritos`** (exatamente com esse nome) e adicione o cabeçalho na linha 1:
   `Data/Hora | Nome Completo | Número / WhatsApp | Idade | Forma de Pagamento | Tem carro?`
3. No menu da planilha, acesse **Extensões > Apps Script**.
4. Apague o código padrão, cole o conteúdo do arquivo `Code.gs` e salve (`Ctrl + S`).
5. Clique em **Implantar > Nova implantação**.
6. Em **Selecionar tipo**, escolha **App da Web**:
   - **Executar como:** `Eu` (sua conta Google)
   - **Quem pode acessar:** `Qualquer pessoa`
7. Clique em **Implantar**, autorize as permissões solicitadas e copie a **URL do app da Web** gerada (termina em `/exec`).
8. Cole essa URL na constante `SCRIPT_URL` no topo do arquivo `script.js`.

## 2. Publicar no Render Static Site

1. Suba os arquivos (`index.html`, `style.css`, `script.js`, `README.md`) para um repositório no GitHub/GitLab.
2. No painel do [Render](https://render.com), clique em **New + > Static Site**.
3. Conecte o repositório do projeto.
4. Configure o deploy:
   - **Build Command:** deixe em branco
   - **Publish directory:** `.`
5. Clique em **Create Static Site**. Em poucos segundos o link estará pronto para compartilhar no WhatsApp.
