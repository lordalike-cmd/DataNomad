export const isRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const isValidEmail = (email: string): boolean => {
  const re = /S+@S+.S+/;
  return re.test(email);
};