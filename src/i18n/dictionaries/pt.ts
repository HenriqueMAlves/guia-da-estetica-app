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
    title: "Painel",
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
};

export type Dictionary = typeof pt;
