// Replace 39TUONUMERO with the real phone number (e.g. 393331234567)
export const WHATSAPP_PHONE = "39TUONUMERO";

export const waLink = (msg?: string) => {
  const text = encodeURIComponent(
    msg ??
      "Ciao! Ho visto il sito. Vorrei preiscrivere mio figlio al Camp di Ca' de Cio'. Mi servono info per la formula..."
  );
  return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
};
