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
    form: {
      description: "Preencha os dados da nova folha de treino.",
      title: "Título",
      weekday: "Dia da semana",
      weekdayPlaceholder: "Selecione o dia",
      observation: "Observação",
      save: "Salvar",
      discard: "Descartar",
      error: "Não foi possível salvar a folha de treino. Tente novamente.",
    },
    editSheet: {
      title: "Editar folha de treino",
      description: "Altere os dados da folha de treino.",
    },
    columns: {
      name: "Exercício",
      type: "Tipo",
      sets: "Séries",
      reps: "Repetições",
      restTime: "Descanso",
    },
    newExercise: {
      description: "Preencha os dados do novo exercício.",
      submit: "Adicionar exercício",
      error: "Não foi possível adicionar o exercício. Confira os dados e tente novamente.",
    },
    editExercise: {
      title: "Editar exercício",
      description: "Altere os dados do exercício.",
      error: "Não foi possível editar o exercício. Confira os dados e tente novamente.",
    },
    deleteExercise: {
      error: "Não foi possível excluir o exercício. Tente novamente.",
    },
    weekdays: {
      dom: "Domingo",
      seg: "Segunda",
      ter: "Terça",
      qua: "Quarta",
      qui: "Quinta",
      sex: "Sexta",
      sab: "Sábado",
    },
  },
  diet: {
    title: "Dieta",
    new: "Nova Dieta",
    deleteSelected: "Excluir dietas selecionadas",
    open: "Abrir dieta",
    empty: "Nenhuma dieta cadastrada.",
    detail: {
      title: "Detalhe da dieta",
    },
    form: {
      description: "Preencha os dados da nova dieta.",
      title: "Título",
      goal: "Objetivo",
      goalPlaceholder: "Selecione o objetivo",
      percent: "Percentual do objetivo (%)",
      observation: "Observação",
      save: "Salvar",
      discard: "Descartar",
      error: "Não foi possível salvar a dieta. Tente novamente.",
    },
    goals: {
      SURPLUS: "Superávit",
      DEFICIT: "Déficit",
      MAINTENANCE: "Manutenção",
    },
  },
};

export type Dictionary = typeof pt;
