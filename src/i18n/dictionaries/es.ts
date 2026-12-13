import type { Dictionary } from "./pt";

export const es: Dictionary = {
  common: {
    logout: "Salir",
    loading: "Cargando...",
  },
  language: {
    label: "Idioma",
  },
  theme: {
    toggle: "Cambiar tema",
  },
  sidebar: {
    title: "Menú",
    open: "Abrir menú",
    close: "Cerrar menú",
  },
  auth: {
    login: {
      title: "Iniciar sesión",
      description: "Accede a tu cuenta para continuar",
      email: "Correo electrónico",
      emailPlaceholder: "usuario@email.com",
      password: "Contraseña",
      submit: "Iniciar sesión",
      invalid: "Correo o contraseña inválidos.",
    },
  },
  dashboard: {
    title: "Panel",
    welcome: "Hola, {name}",
    stats: {
      users: "Usuarios",
      sessions: "Sesiones activas",
    },
    settings: {
      title: "Configuración",
      name: "Nombre",
      namePlaceholder: "Tu nombre",
      role: "Perfil",
      roles: {
        viewer: "Visualizador",
        editor: "Editor",
        admin: "Administrador",
      },
      active: "Cuenta activa",
      save: "Guardar",
    },
  },
  workout: {
    title: "Entrenamiento",
    displayList: "Mostrar lista",
    displayCarousel: "Mostrar carrusel",
    newSheet: "Nueva Hoja de Entrenamiento",
    deleteSelectedSheets: "Eliminar hojas seleccionadas",
    form: {
      description: "Completa los datos de la nueva hoja de entrenamiento.",
      title: "Título",
      weekday: "Día de la semana",
      weekdayPlaceholder: "Selecciona el día",
      observation: "Observación",
      save: "Guardar",
      discard: "Descartar",
      error: "No fue posible guardar la hoja de entrenamiento. Inténtalo de nuevo.",
    },
    editSheet: {
      title: "Editar hoja de entrenamiento",
      description: "Modifica los datos de la hoja de entrenamiento.",
    },
    columns: {
      name: "Ejercicio",
      type: "Tipo",
      sets: "Series",
      reps: "Repeticiones",
      restTime: "Descanso",
    },
    newExercise: {
      description: "Completa los datos del nuevo ejercicio.",
      submit: "Añadir ejercicio",
      error: "No fue posible añadir el ejercicio. Revisa los datos e inténtalo de nuevo.",
    },
    editExercise: {
      title: "Editar ejercicio",
      description: "Modifica los datos del ejercicio.",
      error: "No fue posible editar el ejercicio. Revisa los datos e inténtalo de nuevo.",
    },
    deleteExercise: {
      error: "No fue posible eliminar el ejercicio. Inténtalo de nuevo.",
    },
    weekdays: {
      dom: "Domingo",
      seg: "Lunes",
      ter: "Martes",
      qua: "Miércoles",
      qui: "Jueves",
      sex: "Viernes",
      sab: "Sábado",
    },
  },
  diet: {
    title: "Dieta",
    new: "Nueva Dieta",
    deleteSelected: "Eliminar dietas seleccionadas",
    open: "Abrir dieta",
    empty: "No hay dietas registradas.",
    detail: {
      title: "Detalle de la dieta",
    },
    form: {
      description: "Completa los datos de la nueva dieta.",
      title: "Título",
      goal: "Objetivo",
      goalPlaceholder: "Selecciona el objetivo",
      percent: "Porcentaje del objetivo (%)",
      observation: "Observación",
      save: "Guardar",
      discard: "Descartar",
      error: "No fue posible guardar la dieta. Inténtalo de nuevo.",
    },
    goals: {
      SURPLUS: "Superávit",
      DEFICIT: "Déficit",
      MAINTENANCE: "Mantenimiento",
    },
  },
};
