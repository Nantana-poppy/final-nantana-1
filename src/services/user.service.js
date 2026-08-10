import { prisma } from "../lib/prisma.js";

export const findDoctorByUsername = async (username) => {
  const user = await prisma.doctor.findFirst({
    where: { username: username },
  });
  return user;
};

export const createUserDoctor = async (
  username,
  hashPassword,
  specialization,
) => {
  const newUser = await prisma.doctor.create({
    data: {
      username,
      password: hashPassword,
      specialization,
    },
  });
  return newUser;
};

export const findUserByUsername = async (username) => {
  const user = await prisma.user.findFirst({
    where: { username: username },
  });
  return user;
};

export const createUser = async (username, hashPassword) => {
  const newUser = await prisma.user.create({
    data: {
      username,
      password: hashPassword,
    },
  });
  return newUser;
};

export const editUser = async (id, username, hashPassword) => {
  const result = await prisma.user.update({
    where: {
      id: id,
    },
    data: {
      username,
      password: hashPassword,
    },
  });
  return result;
};

export const editDoctor = async (
  id,
  username,
  hashPassword,
  specialization,
) => {
  const result = await prisma.doctor.update({
    where: {
      id: id,
    },
    data: {
      username,
      password: hashPassword,
      specialization,
    },
  });
  return result;
};
