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
    form: {
      description: "Fill in the details of the new workout sheet.",
      title: "Title",
      weekday: "Weekday",
      weekdayPlaceholder: "Select the day",
      observation: "Observation",
      save: "Save",
      discard: "Discard",
      error: "Could not save the workout sheet. Please try again.",
    },
    editSheet: {
      title: "Edit workout sheet",
      description: "Change the workout sheet data.",
    },
    columns: {
      name: "Exercise",
      type: "Type",
      sets: "Sets",
      reps: "Reps",
      restTime: "Rest",
    },
    newExercise: {
      description: "Fill in the details of the new exercise.",
      submit: "Add exercise",
      error: "Could not add the exercise. Check the data and try again.",
    },
    editExercise: {
      title: "Edit exercise",
      description: "Change the exercise data.",
      error: "Could not edit the exercise. Check the data and try again.",
    },
    deleteExercise: {
      error: "Could not delete the exercise. Please try again.",
    },
    weekdays: {
      dom: "Sunday",
      seg: "Monday",
      ter: "Tuesday",
      qua: "Wednesday",
      qui: "Thursday",
      sex: "Friday",
      sab: "Saturday",
    },
  },
  diet: {
    title: "Diet",
    new: "New Diet",
    deleteSelected: "Delete selected diets",
    open: "Open diet",
    empty: "No diets yet.",
    detail: {
      title: "Diet details",
    },
    form: {
      description: "Fill in the details of the new diet.",
      title: "Title",
      goal: "Goal",
      goalPlaceholder: "Select the goal",
      percent: "Goal percentage (%)",
      observation: "Observation",
      save: "Save",
      discard: "Discard",
      error: "Could not save the diet. Please try again.",
    },
    goals: {
      SURPLUS: "Surplus",
      DEFICIT: "Deficit",
      MAINTENANCE: "Maintenance",
    },
  },
};
