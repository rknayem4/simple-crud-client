import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export const createUser = async (formData) => {
  "use server";
  const newUser = Object.fromEntries(formData.entries());

  // console.log("newUser data ", newUser);

  const res = await fetch("http://localhost:8000/users", {
    method: "POST",
    headers: {
      "Content-type": "application/json",
    },
    body: JSON.stringify(newUser),
  });

  const data = await res.json();
  console.log("data after post", data);
  // TODO : revalidate the path
  if (data.insertedId) {
    revalidatePath("/users");
  }
  return data;
};

export const updateUser = async (id, formData) => {
  "use server";
  const UpdateUser = Object.fromEntries(formData.entries());
  const res = await fetch(`http://localhost:8000/users/${id}`, {
    method: "PATCH",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(UpdateUser),
  });
  const data = await res.json();
  console.log("after update", data);
  if (data.modifiedCount > 0) {
    revalidatePath('/users');
    redirect('/users');
  }
  // return data;
};

export const deleteUser = async (id) => {
  "use server";

  const res = await fetch(`http://localhost:8000/users/${id}`, {
    method: "DELETE",
  });

  const data = await res.json();
  console.log("after delete", data);

  if (data.deletedCount > 0) {
    revalidatePath("/users");
  }
  return data;
};
