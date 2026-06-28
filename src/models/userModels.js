const users = [
  { id: 1, name: "Ana", email: "ana@example.com", password: "password1" },
  { id: 2, name: "Pedro", email: "pedro@example.com", password: "password2" },
];
export const findByEmail = (email) => users.find((u) => u.email === email);
export const findAll = () => users;

export const findById = (id) => users.find((u) => u.id === id);

export const create = (data) => {
  const newUser = { id: users.length + 1, ...data };
  users.push(newUser);
  return newUser;
};

export const remove = (id) => {
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return null;
  return users.splice(index, 1)[0];
};