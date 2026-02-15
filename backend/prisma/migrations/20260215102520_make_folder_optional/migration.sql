/*
  Warnings:

  - You are about to drop the column `updatedAt` on the `Document` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE `Document` DROP FOREIGN KEY `Document_folderId_fkey`;

-- DropIndex
DROP INDEX `Document_folderId_fkey` ON `Document`;

-- AlterTable
ALTER TABLE `Document` DROP COLUMN `updatedAt`,
    MODIFY `folderId` INTEGER NULL;

-- AddForeignKey
ALTER TABLE `Document` ADD CONSTRAINT `Document_folderId_fkey` FOREIGN KEY (`folderId`) REFERENCES `Folder`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
