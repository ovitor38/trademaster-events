-- AlterTable
ALTER TABLE `http_requests_logging` ADD COLUMN `params` TEXT NULL;

-- CreateTable
CREATE TABLE `workplaces` (
    `id` CHAR(26) NOT NULL,
    `name` VARCHAR(120) NOT NULL,
    `key` VARCHAR(255) NOT NULL,
    `type` VARCHAR(255) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL,

    UNIQUE INDEX `workplaces_key_key`(`key`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
