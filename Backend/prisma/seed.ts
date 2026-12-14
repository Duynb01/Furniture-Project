import { PrismaClient } from '@prisma/client'
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient()

async function main() {
  // Seed Role
  await prisma.role.createMany({
    data: [
      { name: 'ADMIN' },
      { name: 'USER' },
    ],
    skipDuplicates: true,
  })

  // Seed Category
  await prisma.category.createMany({
    data: [
      { name: 'SOFA - GHẾ THƯ GIÃN', slug: 'sofa-ghe-thu-gian' },
      { name: 'BÀN', slug: 'ban' },
      { name: 'GHẾ', slug: 'ghe' },
      { name: 'GIƯỜNG - NỆM', slug: 'giuong-name' },
      { name: 'TỦ - KỆ', slug: 'tu-ke' },
      { name: 'TRANG TRÍ', slug: 'trang-tri' },
      { name: 'NHÀ BẾP', slug: 'nha-bep' },
      { name: 'PHÒNG TẮM', slug: 'phong-tam' },
    ],
    skipDuplicates: true,
  })

  // Tìm role ADMIN
  const adminRole = await prisma.role.findUnique({
    where: { name: "ADMIN" },
  });
  // Seed admin user: chỉ tạo khi DB chưa có admin nào.
  // Email và mật khẩu lấy từ .env (ADMIN_EMAIL, ADMIN_PASSWORD), không ghi trong code.
  if (!adminRole) {
    throw new Error("Không tìm thấy role ADMIN");
  }
  const existingAdmin = await prisma.user.findFirst({
    where: { roleId: adminRole.id },
  });

  if (existingAdmin) {
    console.log("Đã có tài khoản admin, bỏ qua bước tạo admin.");
    return;
  }

  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    throw new Error(
      "Chưa có tài khoản admin. Thêm ADMIN_EMAIL và ADMIN_PASSWORD vào Backend/.env rồi chạy lại seed.",
    );
  }

  const hashedPassword = await bcrypt.hash(adminPassword, 10);
  await prisma.user.create({
    data: {
      name: "Admin",
      email: adminEmail,
      password: hashedPassword,
      roleId: adminRole.id,
    },
  });
  console.log(`Đã tạo tài khoản admin: ${adminEmail}`);
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
