const { PrismaClient } = require("./generated/prisma");
const prisma = new PrismaClient();

//membuat fungsi untuk menjalankan query
const createUser = async () => {
  //membuat user baru
  console.log("membuat user....");
  const userBaru = await prisma.user.create({
    data: {
      name: "joko",
      email: "joko123@gmail.com",
    },
  });
  console.log("data baru sudah ditambahkan");

  //mengambil data user
  console.log("mengambil data user.....");
  const getUsers = await prisma.user.findMany();
  console.log("data user : ", getUsers);
};

//memanggil data
createUser()
  .catch((e) => {
    console.log(e);
    return;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
