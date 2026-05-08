import { revalidatePath } from "next/cache";

export const getUsers = async () => {
  const res = await fetch("http://localhost:8000/users");
  const users = await res.json();
  return users;
};

export const getUsersById = async (id) => {
  const res = await fetch(`http://localhost:8000/users/${id}`);
  const user = await res.json();

  return user;
};
