export const suggestUnits = (melding, eenheden) => {
  if (!melding) return [];

  return eenheden
    .filter(e => e.status === "Beschikbaar")
    .slice(0, 3);
};