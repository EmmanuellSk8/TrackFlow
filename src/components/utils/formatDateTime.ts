const toDate = (v: number | string | Date) => (v instanceof Date ? v : new Date(v));

export const formatDateTime = (v: number | string | Date, locale = "es-ES") =>
  toDate(v).toLocaleString(locale, {
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
