import * as fs from "fs/promises";
import { ParseArgsConfig } from "util";
import { PrismaClient } from "@prisma/client";
import { parseArgs } from "node:util";
import { USER_ROLES } from "@/lib/constants";
import bcrypt from "bcryptjs";
import { ILine, IProduct, ITest } from "@/lib/models/models";

const prisma = new PrismaClient();
const config: ParseArgsConfig = { options: { environment: { type: "string" } } };

async function seedUsers () {
  const superAdmin =  {
    name: "Super Admin",
    email: "schoolwave.super.admin@yopmail.com",
    password: "secret"
  };

  const schoolOwner =  {
    name: "School Owner",
    email: "schoolwave.school.owner@yopmail.com",
    password: "secret"
  };

  const teacher =  {
    name: "Teacher",
    email: "schoolwave.teacher@yopmail.com",
    password: "secret"
  };

  const parent =  {
    name: "Parent",
    email: "schoolwave.parent@yopmail.com",
    password: "secret"
  };

  const student =  {
    name: "Student",
    email: "schoolwave.student@yopmail.com",
    password: "secret"
  };

  await prisma.user.upsert(
    {
      where: { email: superAdmin.email },
      update: {
        name: superAdmin.name,
        claims: {
          createMany: {
            data: [{ role_name: USER_ROLES.SUPER_ADMIN, type: "ROLE" }],
            skipDuplicates: true
          }
        },
      },
      create: {
        ...superAdmin,
        password: bcrypt.hashSync(superAdmin.password, 10),
        claims: { create: { role_name: USER_ROLES.SUPER_ADMIN, type: "ROLE" } },
      }
    }
  );

  await prisma.user.upsert(
    {
      where: { email: schoolOwner.email },
      update: {
        name: schoolOwner.name,
        claims: {
          createMany: {
            data: [{ role_name: USER_ROLES.SCHOOL_OWNER, type: "ROLE" }],
            skipDuplicates: true
          }
        },
      },
      create: {
        ...schoolOwner,
        password: bcrypt.hashSync(schoolOwner.password, 10),
        claims: { create: { role_name: USER_ROLES.SCHOOL_OWNER, type: "ROLE" } },
      }
    }
  );

  await prisma.user.upsert(
    {
      where: { email: teacher.email },
      update: {
        name: teacher.name,
        claims: {
          createMany: {
            data: [{ role_name: USER_ROLES.TEACHER, type: "ROLE" }],
            skipDuplicates: true
          }
        },
      },
      create: {
        ...teacher,
        password: bcrypt.hashSync(teacher.password, 10),
        claims: { create: { role_name: USER_ROLES.TEACHER, type: "ROLE" } },
      }
    }
  );

  await prisma.user.upsert(
    {
      where: { email: parent.email },
      update: {
        name: parent.name,
        claims: {
          createMany: {
            data: [{ role_name: USER_ROLES.PARENT, type: "ROLE" }],
            skipDuplicates: true
          }
        },
      },
      create: {
        ...parent,
        password: bcrypt.hashSync(parent.password, 10),
        claims: { create: { role_name: USER_ROLES.PARENT, type: "ROLE" } },
      }
    }
  );

  await prisma.user.upsert(
    {
      where: { email: student.email },
      update: {
        name: student.name,
        claims: {
          createMany: {
            data: [{ role_name: USER_ROLES.STUDENT, type: "ROLE" }],
            skipDuplicates: true
          }
        },
      },
      create: {
        ...student,
        password: bcrypt.hashSync(student.password, 10),
        claims: { create: { role_name: USER_ROLES.STUDENT, type: "ROLE" } },
      }
    }
  );

  console.log("Users seeding complete");
}

async function seedPermissionsAndRoles () {
  interface Permission {
    name: string;
    module: string;
    action: string;
    active: boolean;
    resource_id?: string;
  }

  interface Role {
    name: string;
    active: boolean;
    built_in: boolean;
    permission_names: string[];
  }

  const permissions = JSON.parse(await fs.readFile("./prisma/seed-data/dev/permissions.json", "utf-8")) as Permission[];
  const rolesJson = JSON.parse(await fs.readFile("./prisma/seed-data/dev/roles.json", "utf-8")) as Role[];

  await prisma.permission.createMany({
    data: permissions.map((item) => ({ ...item, active: true })),
    skipDuplicates: true,
  });

  console.log("Permissions seeding complete");

  for (const { name, active, built_in, permission_names } of rolesJson) {
    const validRolePermissions = permissions.filter(({ name }) => permission_names.includes(name)).map(({ name }) => name);

    await prisma.role.upsert({
      where: { name },
      update: {
        active,
        permissions: {
          createMany: {
            data: validRolePermissions.map((name) => ({
              active,
              permission_name: name
            })),
            skipDuplicates: true,
          }
        }
      },
      create: {
        name,
        built_in: built_in,
        active: true,
        permissions: {
          createMany: {
            data: validRolePermissions.map((name) => ({
              active,
              permission_name: name
            })),
            skipDuplicates: true,
          }
        }
      }
    });
  }

  console.log("Roles seeding complete");
}

async function seedProducts () {
  const file = await fs.readFile("./prisma/seed-data/dev/products.json", "utf-8");
  const data = JSON.parse(file) as Omit<IProduct, "id" | "created_at" | "updated_at" | "deleted_at">[];

for (const item of data) {
  await prisma.product.upsert({
    where: { name: item.name },
    update: {
      description: item.description,
      image: item.image,
      slug: item.slug,
    },
    create: {
      name: item.name,   
      description: item.description,
      image: item.image,
      slug: item.slug,
    },
  });
}

  console.log("Products seeding complete");
}

async function seedTests () {
  const file = await fs.readFile("./prisma/seed-data/dev/tests.json", "utf-8");
  const data = JSON.parse(file) as Omit<ITest, "id" | "created_at" | "updated_at" | "deleted_at">[];

  for (const item of data) {
    const existingTest = await prisma.test.findFirst({ where: { name: item.name } });

    if(!existingTest) {
      await prisma.test.create({
        data: {
          name: item.name,
          description: item.description,
        }
      });
    }
  }

  console.log("Tests seeding complete");
}

async function seedLines () {
  const file = await fs.readFile("./prisma/seed-data/dev/lines.json", "utf-8");
  const data = JSON.parse(file) as Omit<ILine, "id" | "created_at" | "updated_at" | "deleted_at">[];
  const afflatoxinTest = await prisma.test.findFirst({where: {name: "Aflatoxin"}})

  if(!afflatoxinTest){
    console.log("Afflatoxin test not found")
  }

  for (const item of data) {
    const existingLine = await prisma.line.findFirst({ where: { name: item.name } });

    if(!existingLine) {
      await prisma.line.create({
        data: {
          name: item.name,
          description: item.description,
          test_id: afflatoxinTest?.id as string,
          data_type: item.data_type,
          great: item.great,
          good: item.good,
          bad: item.bad
        }
      });
    }
  }

  console.log("Tests seeding complete");
}

async function seedDev () {
  try {
    await seedPermissionsAndRoles();
    await seedUsers();
    await seedProducts();
    await seedTests();
    await seedLines();

  } catch (error) {
    console.error("Error seeding data:", error);
  } finally {
    await prisma.$disconnect();
  }
}

/**
 * NOTE
 * ⚠️ Only modify this if you know what you are doing
 * -------------------------------------------------
 * This should be idempotent so that it can be ran in production
 * without modifying already existing records.
 */
async function seedProd () {
  try {
    await seedPermissionsAndRoles();
    await seedUsers();
    await seedProducts();
    await seedTests();
    await seedLines();
  } catch (error) {
    console.error("Error seeding data:", error);
  } finally {
    await prisma.$disconnect();
  }
}

async function main () {
  const { values: { environment } } = parseArgs(config);

  if (
    environment
      ?.toString()
      ?.toLocaleLowerCase()
      ?.includes("prod")
  ) {
    await seedProd();

    return;
  }

  await seedDev();
}

main();
