const validateEmail = function (email) {
  const regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
  return regex.test(email);
};
const validatePassword = function (password) {
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);
  return password.length > 6 && hasNumber && hasSymbol;
};
export { validateEmail, validatePassword };
