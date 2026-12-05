export const maskEmail = (email?: string): string => {
  if (!email) return "";

  const [username, domain] = email.split("@");

  if (!username || !domain) return email;

  const visibleCharacters = username.slice(0, 2);
  const maskedCharacters = "*".repeat(Math.max(username.length - 2, 3));

  return `${visibleCharacters}${maskedCharacters}@${domain}`;
};
