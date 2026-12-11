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
  },
};
