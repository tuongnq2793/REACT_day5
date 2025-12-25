export const login = (email) => {
  localStorage.setItem("isLogin", "true");
  localStorage.setItem("email", email);
};

export const logout = () => {
  localStorage.removeItem("isLogin");
  localStorage.removeItem("email");
};

export const isLogin = () => {
  return localStorage.getItem("isLogin") === "true";
};
