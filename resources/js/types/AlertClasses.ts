
export const alertClasses = {
  success: {
    container: "bg-green-50 border border-green-200 text-green-700",
    icon: "text-green-600",
    title: "text-green-800",
    description: "text-green-700",
  },

  error: {
    container: "bg-red-50 border border-red-200 text-red-700",
    icon: "text-red-600",
    title: "text-red-800",
    description: "text-red-700",
  },

  info: {
    container: "bg-blue-50 border border-blue-200 text-blue-700",
    icon: "text-blue-600",
    title: "text-blue-800",
    description: "text-blue-700",
  },

  warning: {
    container: "bg-yellow-50 border border-yellow-200 text-yellow-700",
    icon: "text-yellow-600",
    title: "text-yellow-800",
    description: "text-yellow-700",
  },
} as const;

export type AlertType = keyof typeof alertClasses;
