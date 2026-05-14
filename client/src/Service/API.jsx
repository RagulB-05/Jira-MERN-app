export const getHeaderAuth = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  return {
    "Content-Type": "application/json",
    Authorization: user.token ? `Bearer ${user.token}` : "",
  };
};
