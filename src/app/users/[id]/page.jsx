import { getUsersById } from "@/app/lib/data";
import { Button } from "@heroui/react";
import Link from "next/link";
import React from "react";

const UsersDetailsPage = async ({ params }) => {
  const { id } = await params;
  const user = await getUsersById(id);
  console.log(user);
  return (
    <div className="p-12 m-12 text-center">
      <h4>Users Details Pages</h4>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
      <Link href="/users">
        <Button variant="outline">Back</Button>
      </Link>
    </div>
  );
};

export default UsersDetailsPage;
