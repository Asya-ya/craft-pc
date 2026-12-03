import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core";

export const productStatuses = ["draft", "published", "archived"] as const;
export const productAvailability = [
  "in_stock",
  "to_order",
  "sold_out",
] as const;

const id = () =>
  text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID());

const createdAt = () =>
  integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`);

const updatedAt = () =>
  integer("updated_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`)
    .$onUpdateFn(() => new Date());

export const products = sqliteTable(
  "products",
  {
    id: id(),
    slug: text("slug").notNull(),
    sku: text("sku"),
    title: text("title").notNull(),
    series: text("series"),
    status: text("status", { enum: productStatuses })
      .notNull()
      .default("draft"),
    availability: text("availability", { enum: productAvailability })
      .notNull()
      .default("to_order"),
    priceRub: integer("price_rub").notNull().default(0),
    oldPriceRub: integer("old_price_rub"),
    shortDescription: text("short_description"),
    description: text("description"),
    cpu: text("cpu"),
    cpuFamily: text("cpu_family"),
    gpu: text("gpu"),
    gpuFamily: text("gpu_family"),
    motherboard: text("motherboard"),
    memory: text("memory"),
    memoryGb: integer("memory_gb"),
    memoryType: text("memory_type"),
    storage: text("storage"),
    storageGb: integer("storage_gb"),
    caseName: text("case_name"),
    powerSupply: text("power_supply"),
    cooling: text("cooling"),
    operatingSystem: text("operating_system"),
    warrantyMonths: integer("warranty_months").notNull().default(24),
    resolutionLabels: text("resolution_labels", { mode: "json" })
      .$type<string[]>()
      .notNull()
      .default(sql`'[]'`),
    specifications: text("specifications", { mode: "json" })
      .$type<Record<string, string>>()
      .notNull()
      .default(sql`'{}'`),
    avitoUrl: text("avito_url"),
    isFeatured: integer("is_featured", { mode: "boolean" })
      .notNull()
      .default(false),
    sortOrder: integer("sort_order").notNull().default(0),
    publishedAt: integer("published_at", { mode: "timestamp" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [
    uniqueIndex("products_slug_unique").on(table.slug),
    uniqueIndex("products_sku_unique").on(table.sku),
    index("products_status_idx").on(table.status),
    index("products_availability_idx").on(table.availability),
    index("products_series_idx").on(table.series),
    index("products_price_idx").on(table.priceRub),
    index("products_featured_sort_idx").on(
      table.isFeatured,
      table.sortOrder,
    ),
    check("products_price_non_negative", sql`${table.priceRub} >= 0`),
    check(
      "products_old_price_non_negative",
      sql`${table.oldPriceRub} is null or ${table.oldPriceRub} >= 0`,
    ),
    check(
      "products_memory_non_negative",
      sql`${table.memoryGb} is null or ${table.memoryGb} >= 0`,
    ),
    check(
      "products_storage_non_negative",
      sql`${table.storageGb} is null or ${table.storageGb} >= 0`,
    ),
    check(
      "products_warranty_non_negative",
      sql`${table.warrantyMonths} >= 0`,
    ),
  ],
);

export const productImages = sqliteTable(
  "product_images",
  {
    id: id(),
    productId: text("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    filePath: text("file_path").notNull(),
    alt: text("alt"),
    sortOrder: integer("sort_order").notNull().default(0),
    isCover: integer("is_cover", { mode: "boolean" })
      .notNull()
      .default(false),
    createdAt: createdAt(),
  },
  (table) => [
    index("product_images_product_sort_idx").on(
      table.productId,
      table.sortOrder,
    ),
    uniqueIndex("product_images_product_path_unique").on(
      table.productId,
      table.filePath,
    ),
  ],
);

export const adminUsers = sqliteTable(
  "admin_users",
  {
    id: id(),
    email: text("email").notNull(),
    passwordHash: text("password_hash").notNull(),
    name: text("name"),
    isActive: integer("is_active", { mode: "boolean" })
      .notNull()
      .default(true),
    lastLoginAt: integer("last_login_at", { mode: "timestamp" }),
    createdAt: createdAt(),
    updatedAt: updatedAt(),
  },
  (table) => [uniqueIndex("admin_users_email_unique").on(table.email)],
);

export const adminSessions = sqliteTable(
  "admin_sessions",
  {
    id: id(),
    adminId: text("admin_id")
      .notNull()
      .references(() => adminUsers.id, { onDelete: "cascade" }),
    tokenHash: text("token_hash").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp" }).notNull(),
    lastSeenAt: integer("last_seen_at", { mode: "timestamp" }),
    createdAt: createdAt(),
  },
  (table) => [
    uniqueIndex("admin_sessions_token_hash_unique").on(table.tokenHash),
    index("admin_sessions_admin_idx").on(table.adminId),
    index("admin_sessions_expires_idx").on(table.expiresAt),
  ],
);

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type ProductImage = typeof productImages.$inferSelect;
export type NewProductImage = typeof productImages.$inferInsert;
export type AdminUser = typeof adminUsers.$inferSelect;
export type NewAdminUser = typeof adminUsers.$inferInsert;
export type AdminSession = typeof adminSessions.$inferSelect;
export type NewAdminSession = typeof adminSessions.$inferInsert;
