
export const WHATSAPP_NUMBERS = [
  {
    label: "WhatsApp 1",
    number: "923148806915",
  },
  {
    label: "WhatsApp 2",
    number: "923228806915",
  },
];

export const INSTAGRAM_URL =
  "https://www.instagram.com/nikkah.ly/";

export const FACEBOOK_URL =
  "https://www.facebook.com/profile.php?id=61592217392040";

export function getWhatsAppUrl(
  message = "Assalam o Alaikum, I would like to enquire about Nikkahly Marriage Bureau.",
  number = WHATSAPP_NUMBERS[0].number
) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
