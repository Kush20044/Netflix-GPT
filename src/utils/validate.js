export const checkValidData = (email, password, full_Name = null) => {
  const isEmailValid = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);
  const isPasswordValid = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/.test(password);

  if (!isEmailValid) return "E-mail is not valid";
  if (!isPasswordValid)
    return "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one number";

  if (full_Name !== null) {
    const isFullNameValid = /(^[A-Za-z]{3,16})( [A-Za-z]{3,16})*$/.test(full_Name);
    if (!isFullNameValid) return "Enter valid Full Name";
  }

  return null;
};
