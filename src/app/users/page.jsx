"";
import React from "react";
import { getUsers } from "../lib/data";
import UsersTable from "@/Components/UsersTable";
import { createUser, deleteUser } from "../lib/actions";
import AddUser from "@/Components/AddUser";

const UsersPage = async () => {
  const users = await getUsers();
  console.log(users);

  return (
    <div className="container mx-auto">
      <div className="flex justify-between my-5 ">
        User Management: {users.length}
        <AddUser createUser={createUser}></AddUser>
      </div>
      <UsersTable users={users} deleteUserAction={deleteUser}></UsersTable>
    </div>
  );
};

export default UsersPage;
