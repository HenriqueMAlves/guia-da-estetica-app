export const pt = {
  common: {
    logout: "Sair",
    loading: "Carregando...",
  },
  language: {
    label: "Idioma",
  },
  theme: {
    toggle: "Alternar tema",
  },
  sidebar: {
    title: "Guia da Estética",
    open: "Abrir menu",
    close: "Fechar menu",
  },
  auth: {
    login: {
      title: "Entrar",
      description: "Acesse sua conta para continuar",
      email: "E-mail",
      emailPlaceholder: "usuario@email.com",
      password: "Senha",
      submit: "Entrar",
      invalid: "E-mail ou senha inválidos.",
    },
  },
  dashboard: {
    title: "Dashboard",
    welcome: "Olá, {name}",
    stats: {
      users: "Usuários",
      sessions: "Sessões ativas",
    },
    settings: {
      title: "Configurações",
      name: "Nome",
      namePlaceholder: "Seu nome",
      role: "Perfil",
      roles: {
        viewer: "Visualizador",
        editor: "Editor",
        admin: "Administrador",
      },
      active: "Conta ativa",
      save: "Salvar",
    },
  },
  workout: {
    title: "Treino",
    displayList: "Exibir lista",
    displayCarousel: "Exibir carrossel",
    newSheet: "Nova Folha de Treino",
    deleteSelectedSheets: "Excluir Folhas selecionadas",
  },
};

export type Dictionary = typeof pt;
