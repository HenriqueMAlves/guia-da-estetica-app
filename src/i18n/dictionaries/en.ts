import type { Dictionary } from "./pt";

export const en: Dictionary = {
  common: {
    logout: "Log out",
    loading: "Loading...",
  },
  language: {
    label: "Language",
  },
  theme: {
    toggle: "Toggle theme",
  },
  sidebar: {
    title: "Menu",
    open: "Open menu",
    close: "Close menu",
  },
  auth: {
    login: {
      title: "Sign in",
      description: "Access your account to continue",
      email: "Email",
      emailPlaceholder: "user@email.com",
      password: "Password",
      submit: "Sign in",
      invalid: "Invalid email or password.",
    },
  },
  dashboard: {
    title: "Dashboard",
    welcome: "Hello, {name}",
    stats: {
      users: "Users",
      sessions: "Active sessions",
    },
    settings: {
      title: "Settings",
      name: "Name",
      namePlaceholder: "Your name",
      role: "Role",
      roles: {
        viewer: "Viewer",
        editor: "Editor",
        admin: "Administrator",
      },
      active: "Active account",
      save: "Save",
    },
  },
  workout: {
    title: "Workout",
    displayList: "Display list",
    displayCarousel: "Display carousel",
    newSheet: "New Workout Sheet",
    deleteSelectedSheets: "Delete selected sheets",
  },
};
