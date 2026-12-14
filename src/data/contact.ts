import business from "./business.json";
export const whatsappLink = (message = business.messages.quote) =>
  business.whatsapp + "?text=" + encodeURIComponent(message);
export const navigation = [
  ["Início", "#inicio"],
  ["Serviços", "#servicos"],
  ["Como funciona", "#como-funciona"],
  ["Avaliações", "#avaliacoes"],
  ["Contato", "#contato"],
] as const;
