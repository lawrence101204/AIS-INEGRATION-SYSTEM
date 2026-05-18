USE `ais-integrated-systems`;
ALTER TABLE `user`
ADD COLUMN `legacyStudentId` VARCHAR(100) NULL AFTER `status`,
ADD INDEX `idx_legacy_student_id` (`legacyStudentId`);
