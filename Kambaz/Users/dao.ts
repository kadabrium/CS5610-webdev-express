import { v4 as uuidv4 } from "uuid";
import { KambazDbData, type User } from "../Database";


export default function UsersDao(db: KambazDbData) {
  let { users } = db;

  const listAllUsers = (): Omit<User, "password">[] =>  {
    return users.map((u) => 
      {
        const { password, ...rest } = u;
        return rest;
      }
    );
  }

  const createUser = (user) => {
    const newUser = { ...user, _id: uuidv4() };
    users = [...users, newUser];
    return newUser;
  };

  const updateUser = (userId, user) =>
    (users = users.map((u) => (u._id === userId ? user : u)));

  const findUserByUsername = (username) =>
    users.find((user) => user.username === username);

  const findUserByCredentials = (username, password) =>
    users.find((user) => user.username === username && user.password === password);

  const findUserById = (userId) =>
    users.find((user) => user._id === userId);


  return { findUserByCredentials, findUserByUsername, findUserById,
    createUser, updateUser, listAllUsers };
}