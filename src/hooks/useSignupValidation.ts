export const useSignupValidation = () => {
  const validateEmail = (email: string) => {
    if (!email.trim()) return "Email is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Enter a valid email";

    return "";
  };

  const validatePassword = (password: string) => {
    if (!password) return "Password is required";
    if (password.length < 6) return "At least 6 characters required";
    return "";
  };

  const validateConfirmPassword = (
    password: string,
    confirmPassword: string
  ) => {
    if (!confirmPassword) return "Confirm password is required";
    if (password !== confirmPassword) return "Passwords do not match";
    return "";
  };

  const getPasswordStrength = (password: string) => {
    if (password.length < 6) return "Weak";
    if (password.match(/^(?=.*[A-Za-z])(?=.*\d).{6,}$/)) return "Medium";
    if (password.match(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/))
      return "Strong";
    return "Weak";
  };

  return {
    validateEmail,
    validatePassword,
    validateConfirmPassword,
    getPasswordStrength,
  };
};
