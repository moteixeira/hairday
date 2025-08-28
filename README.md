<h1 align="center"> HairDay </h1>

<p align="center">
Sistema de agendamento para salão de beleza desenvolvido com JavaScript moderno e JSON Server. <br/>
Um projeto completo para gerenciar horários e agendamentos de forma simples e eficiente.
</p>

<p align="center">
  <a href="#-tecnologias">Tecnologias</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-projeto">Projeto</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-funcionalidades">Funcionalidades</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#-como-executar">Como Executar</a>&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;
  <a href="#memo-licença">Licença</a>
</p>

<p align="center">
  <img alt="License" src="https://img.shields.io/static/v1?label=license&message=MIT&color=49AA26&labelColor=000000">
</p>

<br>

## 🚀 Tecnologias

Esse projeto foi desenvolvido com as seguintes tecnologias:

- **HTML e CSS** - Estrutura e estilização da interface
- **JavaScript (ES6+)** - Lógica de programação e interações
- **Webpack** - Bundler e configuração do ambiente de desenvolvimento
- **JSON Server** - API REST simulada para persistência de dados
- **Day.js** - Biblioteca para manipulação de datas e horários
- **Git e Github** - Controle de versão

## 💻 Projeto

O HairDay é um sistema completo de agendamento para salão de beleza que permite:

- **Agendamento de horários** - Interface intuitiva para marcar consultas
- **Visualização por períodos** - Organização dos horários por manhã, tarde e noite
- **Cancelamento de agendamentos** - Funcionalidade para desmarcar consultas
- **Persistência de dados** - Armazenamento local com JSON Server
- **Interface responsiva** - Design adaptável para diferentes dispositivos

## 🔧 Funcionalidades

### ✨ Principais Recursos

- **Formulário de Agendamento**: Interface para inserir nome e selecionar data/hora
- **Calendário Interativo**: Seleção de datas com validação de horários disponíveis
- **Visualização por Períodos**: Agendamentos organizados por manhã, tarde e noite
- **Cancelamento de Horários**: Botão para cancelar agendamentos existentes
- **Validação de Horários**: Sistema que impede agendamentos em horários indisponíveis
- **Persistência Local**: Dados salvos em arquivo JSON local

### 📁 Estrutura do Projeto

```
hairday/
├── src/
│   ├── assets/          # Ícones e imagens
│   ├── libs/            # Bibliotecas externas (dayjs)
│   ├── modules/         # Módulos da aplicação
│   │   ├── form/        # Lógica do formulário
│   │   └── schedules/   # Gerenciamento de agendamentos
│   ├── services/        # Serviços de API
│   ├── styles/          # Arquivos CSS
│   └── utils/           # Utilitários
├── db.json              # Banco de dados local
└── webpack.config.js    # Configuração do Webpack
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js instalado
- NPM ou Yarn

### Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/hairday.git
cd hairday
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o servidor JSON (em um terminal)**
```bash
npm run server
```

4. **Execute o projeto (em outro terminal)**
```bash
npm run dev
```

5. **Acesse a aplicação**
```
http://localhost:3000
```

### Scripts Disponíveis

- `npm run server` - Inicia o JSON Server na porta 3001
- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção

## 📱 Funcionalidades Detalhadas

### Agendamento
- Seleção de data através de calendário
- Escolha de horário disponível
- Inserção do nome do cliente
- Validação de horários ocupados

### Visualização
- Agendamentos organizados por período do dia
- Interface limpa e intuitiva
- Ícones para identificação rápida

### Cancelamento
- Botão de cancelamento em cada agendamento
- Confirmação antes da exclusão
- Atualização automática da lista

## Licença

Esse projeto está sob a licença MIT.

---

Desenvolvido com 💜 por Marcos Oliveira
