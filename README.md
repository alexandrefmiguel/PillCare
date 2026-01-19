# 💊 PillCare

Aplicativo mobile para gerenciamento de medicamentos e lembretes de medicação. Desenvolvido com React Native e Expo, o PillCare ajuda você a nunca mais esquecer de tomar seus remédios.

## 📱 Sobre o Projeto

O PillCare é uma solução completa para Promover Autonomia Medicamentosa de Idosos através de App Acessível

- 📝 **Cadastre medicamentos** com informações detalhadas (nome, dosagem, instruções)
- ⏰ **Configure horários** personalizados para cada medicamento
- 🔔 **Receba notificações** lembrando quando é hora de tomar seus remédios
- ✅ **Registre quando tomou** cada medicamento
- 📊 **Acompanhe o histórico** de medicações
- 📸 **Adicione fotos** dos medicamentos para fácil identificação
- 🎨 **Organize por cores** para visualização rápida

## 🚀 Tecnologias

- **React Native** 0.81.4
- **Expo** ~54.0.10
- **TypeScript** 5.9.2
- **Expo Router** - Roteamento baseado em arquivos
- **SQLite** - Banco de dados local
- **Expo Notifications** - Sistema de notificações
- **React Navigation** - Navegação entre telas

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (opcional, mas recomendado)
- Para iOS: [Xcode](https://developer.apple.com/xcode/) (apenas no macOS)
- Para Android: [Android Studio](https://developer.android.com/studio)

## 🛠️ Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd PillCare
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento**
   ```bash
   npm run start
   ```

4. **Execute o app**
   - Pressione `a` para abrir no Android Emulator
   - Pressione `i` para abrir no iOS Simulator
   - Escaneie o QR code com o app Expo Go no seu dispositivo físico

## 📱 Scripts Disponíveis

```bash
# Iniciar servidor de desenvolvimento
npm run start

# Executar no Android
npm run android

# Executar no iOS
npm run ios

# Executar na web
npm run web

# Verificar código com ESLint
npm run lint

# Criar preview build
npm run draft

# Criar development builds
npm run development-builds

# Deploy para produção
npm run deploy
```

## 🏗️ Estrutura do Projeto

```
PillCare/
├── app/                    # Rotas e telas (Expo Router)
│   ├── (tabs)/            # Navegação por abas
│   │   ├── index.tsx      # Tela inicial (medicamentos de hoje)
│   │   └── historico.tsx  # Histórico de medicações
│   └── medicamento/       # Telas de medicamentos
│       ├── cadastrar.tsx  # Cadastro de novo medicamento
│       └── [id].tsx       # Detalhes do medicamento
├── components/            # Componentes reutilizáveis
│   ├── common/           # Componentes comuns
│   ├── medicamento/      # Componentes específicos de medicamentos
│   └── ui/               # Componentes de UI
├── services/             # Serviços e lógica de negócio
│   ├── database.ts       # Operações do banco de dados
│   └── notificationService.ts  # Gerenciamento de notificações
├── hooks/                # Custom hooks
├── types/                # Definições TypeScript
├── constants/            # Constantes e temas
├── assets/               # Imagens e recursos estáticos
└── scripts/              # Scripts utilitários
    └── generate-assets.py  # Gerador de assets do app
```

## 📦 Funcionalidades Principais

### Gerenciamento de Medicamentos
- Cadastro completo com nome, dosagem e instruções
- Sistema de cores para organização visual
- Upload de fotos dos medicamentos
- Ativação/desativação de medicamentos

### Agendamento
- Múltiplos horários por medicamento
- Seleção de dias da semana
- Notificações automáticas

### Registro e Histórico
- Marcação de medicamentos tomados
- Histórico completo de medicações
- Status visual (pendente, tomado, atrasado)

## 🔔 Notificações

O app utiliza o sistema de notificações do Expo para enviar lembretes. Certifique-se de conceder as permissões necessárias quando solicitado.

## 🗄️ Banco de Dados

O PillCare utiliza SQLite local para armazenar todos os dados. O banco de dados é criado automaticamente na primeira execução do app.

## 📄 Licença

Este projeto está sob a licença 0BSD.

## 👤 Autor

**miguell021**

- Expo: [@miguell021](https://expo.dev/@miguell021)
- Bundle ID: `com.miguell021.appPillCare`

## 📚 Recursos Úteis

- [Documentação do Expo](https://docs.expo.dev/)
- [Documentação do React Native](https://reactnative.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [EAS Build](https://docs.expo.dev/build/introduction/)

## ⚠️ Notas Importantes

- Este app é uma ferramenta de apoio e não substitui orientação médica profissional
- Sempre consulte um médico antes de iniciar ou modificar qualquer tratamento medicamentoso
- As notificações dependem das configurações do dispositivo e podem ser afetadas por economizadores de bateria

