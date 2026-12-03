PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_products` (
	`id` text PRIMARY KEY,
	`slug` text NOT NULL,
	`sku` text,
	`title` text NOT NULL,
	`series` text,
	`badge_label` text,
	`status` text DEFAULT 'draft' NOT NULL,
	`availability` text DEFAULT 'to_order' NOT NULL,
	`price_rub` integer DEFAULT 0 NOT NULL,
	`old_price_rub` integer,
	`short_description` text,
	`description` text,
	`cpu` text,
	`cpu_short` text,
	`gpu` text,
	`gpu_short` text,
	`motherboard` text,
	`motherboard_short` text,
	`memory` text,
	`memory_short` text,
	`storage` text,
	`storage_short` text,
	`case_name` text,
	`case_name_short` text,
	`power_supply` text,
	`power_supply_short` text,
	`cooling` text,
	`cooling_short` text,
	`operating_system` text,
	`warranty_months` integer DEFAULT 24 NOT NULL,
	`specifications` text DEFAULT '{}' NOT NULL,
	`avito_url` text,
	`is_featured` integer DEFAULT false NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`published_at` integer,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	CONSTRAINT "products_price_non_negative" CHECK("price_rub" >= 0),
	CONSTRAINT "products_old_price_non_negative" CHECK("old_price_rub" is null or "old_price_rub" >= 0),
	CONSTRAINT "products_warranty_non_negative" CHECK("warranty_months" >= 0)
);
--> statement-breakpoint
INSERT INTO `__new_products`(`id`, `slug`, `sku`, `title`, `series`, `badge_label`, `status`, `availability`, `price_rub`, `old_price_rub`, `short_description`, `description`, `cpu`, `gpu`, `motherboard`, `memory`, `storage`, `case_name`, `power_supply`, `cooling`, `operating_system`, `warranty_months`, `specifications`, `avito_url`, `is_featured`, `sort_order`, `published_at`, `created_at`, `updated_at`) SELECT `id`, `slug`, `sku`, `title`, `series`, `badge_label`, `status`, `availability`, `price_rub`, `old_price_rub`, `short_description`, `description`, `cpu`, `gpu`, `motherboard`, `memory`, `storage`, `case_name`, `power_supply`, `cooling`, `operating_system`, `warranty_months`, `specifications`, `avito_url`, `is_featured`, `sort_order`, `published_at`, `created_at`, `updated_at` FROM `products`;--> statement-breakpoint
DROP TABLE `products`;--> statement-breakpoint
ALTER TABLE `__new_products` RENAME TO `products`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE UNIQUE INDEX `products_slug_unique` ON `products` (`slug`);--> statement-breakpoint
CREATE UNIQUE INDEX `products_sku_unique` ON `products` (`sku`);--> statement-breakpoint
CREATE INDEX `products_status_idx` ON `products` (`status`);--> statement-breakpoint
CREATE INDEX `products_availability_idx` ON `products` (`availability`);--> statement-breakpoint
CREATE INDEX `products_series_idx` ON `products` (`series`);--> statement-breakpoint
CREATE INDEX `products_price_idx` ON `products` (`price_rub`);--> statement-breakpoint
CREATE INDEX `products_featured_sort_idx` ON `products` (`is_featured`,`sort_order`);