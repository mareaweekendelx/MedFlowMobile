# MedFlow Mobile 📱

Versão mobile do sistema MedFlow desenvolvida em **React Native com Expo**.

## 📋 Rotinas Implementadas

| # | Módulo | Descrição |
|---|--------|-----------|
| 1 | **Recepção** | Fila de pacientes em tempo real, registro de chegada, agendamentos do dia |
| 2 | **Triagem** | Coleta de sinais vitais, classificação de risco (Manchester), queixa principal |
| 3 | **Painel Médico** | Lista de pacientes do médico, prontuário eletrônico, pedido de exames |
| 4 | **SADT / Exames** | Fila de exames pendentes, inserção de laudos técnicos, visualização de resultados |

## 🛠 Tecnologias

- **React Native** + **Expo** (~50.0)
- **React Navigation** v6 (Stack Navigator)
- **Axios** para integração com API REST
- **AsyncStorage** para persistência do token JWT
- **Socket.io-client** (preparado para atualizações em tempo real)

## 🚀 Como Rodar

### Pré-requisitos
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- App **Expo Go** no celular (iOS ou Android) ou emulador

### Instalação

```bash
# Entrar na pasta
cd medflow-mobile

# Instalar dependências
npm install

# Iniciar o projeto
npx expo start
```

### Configuração da API

Edite `src/services/api.js` e altere a URL base:

```js
const BASE_URL = 'http://SEU_IP:3001';  // IP da máquina onde o backend roda
```

> ⚠️ Use o IP local da sua rede (ex: `192.168.1.10:3001`), não `localhost`, pois o celular físico não consegue acessar `localhost` da máquina.

## 📱 Telas

### Login
- Autenticação com e-mail e senha
- Token JWT armazenado com segurança
- Modo demo: use `admin@medflow.com` com qualquer senha

### Dashboard (Home)
- Saudação personalizada por usuário
- Painel com estatísticas em tempo real
- Acesso rápido às 4 rotinas implementadas

### Recepção
- **Aba Fila**: lista de pacientes com status (Aguardando, Triagem, Atendimento, Concluído)
- **Aba Agenda**: agendamentos do dia com horários e médicos
- Registrar chegada de novos pacientes via modal
- Encaminhar paciente para triagem ou marcar como urgente

### Triagem
- Lista de pacientes aguardando triagem
- Formulário completo de sinais vitais:
  - Pressão arterial (sistólica / diastólica)
  - Frequência cardíaca
  - Temperatura
  - Saturação de O₂
  - Peso
- Classificação de risco (Protocolo Manchester):
  - 🔴 Vermelha – Emergência
  - 🟡 Amarela – Urgente
  - 🟢 Verde – Pouco Urgente
  - 🔵 Azul – Não Urgente
- Campo de queixa principal
- Encaminha automaticamente para fila do médico

### Painel Médico
- Fila do médico com indicação visual da classificação de risco
- Prontuário eletrônico com histórico de consultas
- Campos para anamnese, diagnóstico, prescrição e observações
- Solicitar pedido de exame integrado (abre modal SADT)
- Finalizar e atualizar prontuário

### SADT / Exames
- **Aba Pendentes**: exames aguardando laudo
- **Aba Laudados**: exames com resultado disponível
- Inserir laudo técnico com campo de texto livre
- Visualizar laudo completo de exames já laudados
- Notificação de envio ao prontuário do paciente

## 🗂 Estrutura do Projeto

```
medflow-mobile/
├── App.js                        # Entry point
├── app.json                      # Configuração Expo
├── package.json
├── babel.config.js
└── src/
    ├── context/
    │   └── AuthContext.js        # Gerenciamento de autenticação
    ├── navigation/
    │   └── AppNavigator.js       # Rotas e navegação
    ├── screens/
    │   ├── LoginScreen.js        # Tela de login
    │   ├── HomeScreen.js         # Dashboard principal
    │   ├── RecepcaoScreen.js     # Rotina 1: Recepção
    │   ├── TriagemScreen.js      # Rotina 2: Triagem
    │   ├── PainelMedicoScreen.js # Rotina 3: Painel Médico
    │   └── SADTScreen.js         # Rotina 4: Exames SADT
    ├── components/
    │   └── index.js              # Componentes reutilizáveis
    ├── services/
    │   └── api.js                # Integração com backend MedFlow
    └── utils/
        └── theme.js              # Design tokens (cores, tipografia)
```

## 🔐 Autenticação

O app usa **JWT Bearer Token** armazenado no `AsyncStorage`. O token é automaticamente incluído em todas as requisições via interceptor do Axios.

Para conectar ao backend MedFlow existente, as credenciais são as mesmas da versão web:
- **E-mail:** `admin@medflow.com`
- **Perfil:** Administrador (pode criar outros usuários pelo painel Admin)

## 📦 Gerar APK (Android)

```bash
# Instalar EAS CLI
npm install -g eas-cli

# Login na conta Expo
eas login

# Build para Android
eas build --platform android --profile preview
```

---

Desenvolvido como extensão mobile do projeto **MedFlow** (Luiz Gustavo Balbino e Marcio Henrique Sodre).
