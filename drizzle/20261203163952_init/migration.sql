CREATE TABLE `admin_sessions` (
	`id` text PRIMARY KEY,
	`admin_id` text NOT NULL,
	`token_hash` text NOT NULL,
	`expires_at` integer NOT NULL,
	`last_seen_at` integer,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	CONSTRAINT `fk_admin_sessions_admin_id_admin_users_id_fk` FOREIGN KEY (`admin_id`) REFERENCES `admin_users`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `admin_users` (
	`id` text PRIMARY KEY,
	`email` text NOT NULL,
	`password_hash` text NOT NULL,
	`name` text,
	`is_active` integer DEFAULT true NOT NULL,
	`last_login_at` integer,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE TABLE `product_images` (
	`id` text PRIMARY KEY,
	`product_id` text NOT NULL,
	`file_path` text NOT NULL,
	`alt` text,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`is_cover` integer DEFAULT false NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	CONSTRAINT `fk_product_images_product_id_products_id_fk` FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON DELETE CASCADE
);
--> statement-breakpoint
CREATE TABLE `products` (
	`id` text PRIMARY KEY,
	`slug` text NOT NULL,
	`sku` text,
	`title` text NOT NULL,
	`series` text,
	`status` text DEFAULT 'draft' NOT NULL,
	`availability` text DEFAULT 'to_order' NOT NULL,
	`price_rub` integer DEFAULT 0 NOT NULL,
	`old_price_rub` integer,
	`short_description` text,
	`description` text,
	`cpu` text,
	`cpu_family` text,
	`gpu` text,
	`gpu_family` text,
	`motherboard` text,
	`memory` text,
	`memory_gb` integer,
	`memory_type` text,
	`storage` text,
	`storage_gb` integer,
	`case_name` text,
	`power_supply` text,
	`cooling` text,
	`operating_system` text,
	`warranty_months` integer DEFAULT 24 NOT NULL,
	`resolution_labels` text DEFAULT '[]' NOT NULL,
	`specifications` text DEFAULT '{}' NOT NULL,
	`avito_url` text,
	`is_featured` integer DEFAULT false NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`published_at` integer,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	CONSTRAINT "products_price_non_negative" CHECK("price_rub" >= 0),
	CONSTRAINT "products_old_price_non_negative" CHECK("old_price_rub" is null or "old_price_rub" >= 0),
	CONSTRAINT "products_memory_non_negative" CHECK("memory_gb" is null or "memory_gb" >= 0),
	CONSTRAINT "products_storage_non_negative" CHECK("storage_gb" is null or "storage_gb" >= 0),
	CONSTRAINT "products_warranty_non_negative" CHECK("warranty_months" >= 0)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admin_sessions_token_hash_unique` ON `admin_sessions` (`token_hash`);--> statement-breakpoint
CREATE INDEX `admin_sessions_admin_idx` ON `admin_sessions` (`admin_id`);--> statement-breakpoint
CREATE INDEX `admin_sessions_expires_idx` ON `admin_sessions` (`expires_at`);--> statement-breakpoint
CREATE UNIQUE INDEX `admin_users_email_unique` ON `admin_users` (`email`);--> statement-breakpoint
CREATE INDEX `product_images_product_sort_idx` ON `product_images` (`product_id`,`sort_order`);--> statement-breakpoint
CREATE UNIQUE INDEX `product_images_product_path_unique` ON `product_images` (`product_id`,`file_path`);--> statement-breakpoint
CREATE UNIQUE INDEX `products_slug_unique` ON `products` (`slug`);--> statement-breakpoint
CREATE UNIQUE INDEX `products_sku_unique` ON `products` (`sku`);--> statement-breakpoint
CREATE INDEX `products_status_idx` ON `products` (`status`);--> statement-breakpoint
CREATE INDEX `products_availability_idx` ON `products` (`availability`);--> statement-breakpoint
CREATE INDEX `products_series_idx` ON `products` (`series`);--> statement-breakpoint
CREATE INDEX `products_price_idx` ON `products` (`price_rub`);--> statement-breakpoint
CREATE INDEX `products_featured_sort_idx` ON `products` (`is_featured`,`sort_order`);