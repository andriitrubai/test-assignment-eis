export const toBearerHeaders = (token: string): Record<string, string> => {
  return { authorization: `Bearer ${token}` };
};
