
import { updateUser } from "@/app/lib/actions";
import { getUsersById } from "@/app/lib/data";
import { Button, Input, Label, Modal, TextField } from "@heroui/react";
import Link from "next/link";
import React from "react";

const UpdateUser = async ({ params }) => {
  const { id } = await params;
  const user = await getUsersById(id);
  console.log(user);
  const updateUserWap =async (formData) => {
    'use server'
    return updateUser(id, formData);
  };
  return (
    <div className="container mx-auto ">
      <h2 className="text-2xl text-center">Update User Information</h2>
      <p className="text-center"> User: {user.name}</p>
      <div className="w-1/2 mx-auto">
        <form
          action={updateUserWap}
          className="flex flex-col gap-4 border p-4 m-4 rounded-2xl"
        >
          <TextField
            className="w-full"
            name="name"
            type="text"
            defaultValue={user.name}
          >
            <Label>Name</Label>
            <Input placeholder="Enter your name" />
          </TextField>
          <TextField
            className="w-full"
            name="email"
            type="email"
            defaultValue={user.email}
          >
            <Label>Email</Label>
            <Input placeholder="Enter your email" />
          </TextField>

          <TextField className="w-full" name="role" defaultValue={user.role}>
            <Label>Role</Label>
            <Input placeholder="Enter your role" />
          </TextField>
          <div className="flex justify-between">
            <Link href="/users">
              <Button slot="close" variant="secondary">
                Back
              </Button>
            </Link>
            <Button type="submit" slot="close">
              Add User{" "}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateUser;
