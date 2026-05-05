// Formato wa.me: solo cifre, con prefisso paese (es. 393331234567)
export const WHATSAPP_PHONE = "393922834562";

export const waLink = (msg?: string) => {
  const text = encodeURIComponent(
    msg ??
      "Ciao! Ho visto il vostro sito e sarei interessato a iscrivere mio figlio al campo estivo. Mi dareste qualche informazione in più su come funziona? Grazie!"
  );
  return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
};
