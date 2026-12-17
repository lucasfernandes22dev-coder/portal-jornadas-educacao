/** Próxima aba para setas, Home e End; `undefined` quando a tecla não navega entre abas. */
export const nextTab = (key: string, index: number, total: number) =>
  ({
    ArrowRight: (index + 1) % total,
    ArrowLeft: (index - 1 + total) % total,
    Home: 0,
    End: total - 1,
  })[key];
