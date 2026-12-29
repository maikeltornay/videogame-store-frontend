//export action functions for login, update and logout

export const loginSuccess = (data) => ({
  type: "LOGIN_SUCCESS",
  payload: data,
});

export const updateUser = (data) => ({
  type: "UPDATE_USER",
  payload: data,
});

export const logout = (data) => ({
  type: "LOGOUT",
});
