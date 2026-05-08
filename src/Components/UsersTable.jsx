"use client";
import { AlertDialog, Button, Table } from "@heroui/react";
import Link from "next/link";
import React from "react";

const UsersTable = ({ users, deleteUserAction }) => {
  const handleDelete = async (id) => {
    await deleteUserAction(id);
  };
  return (
    <div>
      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Team members" className="min-w-[600px]">
            <Table.Header>
              <Table.Column>SL</Table.Column>
              <Table.Column isRowHeader>Name</Table.Column>
              <Table.Column>Role</Table.Column>
              <Table.Column>Email</Table.Column>
              <Table.Column>Status</Table.Column>
            </Table.Header>
            <Table.Body>
              {users.map((data, ind) => (
                <Table.Row key={data._id}>
                  <Table.Cell>{ind + 1}</Table.Cell>
                  <Table.Cell>{data.name}</Table.Cell>
                  <Table.Cell>{data.role}</Table.Cell>
                  <Table.Cell>{data.email}</Table.Cell>
                  <Table.Cell>
                    <Link href={`users/${data._id}`}>
                      <Button variant="outline">Details</Button>
                    </Link>
                    <Link href={`users/${data._id}/edit`}>
                      <Button variant="outline">Edit</Button>
                    </Link>

                    <AlertDialog>
                      <Button variant="danger">Delete</Button>
                      <AlertDialog.Backdrop>
                        <AlertDialog.Container>
                          <AlertDialog.Dialog className="sm:max-w-[400px]">
                            <AlertDialog.CloseTrigger />
                            <AlertDialog.Header>
                              <AlertDialog.Icon status="danger" />
                              <AlertDialog.Heading>
                                Delete Users ?
                              </AlertDialog.Heading>
                            </AlertDialog.Header>
                            <AlertDialog.Body>
                              <p>
                                This will permanently delete{" "}
                                <strong>{data.name}</strong> and all of its
                                data. This action cannot be undone.
                              </p>
                            </AlertDialog.Body>
                            <AlertDialog.Footer>
                              <Button slot="close" variant="tertiary">
                                Cancel
                              </Button>
                              <Button
                                onClick={() => handleDelete(data._id)}
                                slot="close"
                                variant="danger"
                              >
                                Confirm Delete
                              </Button>
                            </AlertDialog.Footer>
                          </AlertDialog.Dialog>
                        </AlertDialog.Container>
                      </AlertDialog.Backdrop>
                    </AlertDialog>
                  </Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </div>
  );
};

export default UsersTable;
