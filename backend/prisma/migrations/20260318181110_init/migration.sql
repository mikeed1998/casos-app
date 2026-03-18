-- CreateTable
CREATE TABLE `Caso` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numeroCaso` INTEGER NOT NULL,
    `descripcion` VARCHAR(191) NOT NULL,
    `fechaRegistro` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `fechaCompletado` DATETIME(3) NULL,
    `completado` BOOLEAN NOT NULL DEFAULT false,

    UNIQUE INDEX `Caso_numeroCaso_key`(`numeroCaso`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Accion` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo` VARCHAR(191) NOT NULL,
    `estado` VARCHAR(191) NOT NULL,
    `orden` INTEGER NOT NULL,
    `casoId` INTEGER NOT NULL,

    UNIQUE INDEX `Accion_casoId_orden_key`(`casoId`, `orden`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Accion` ADD CONSTRAINT `Accion_casoId_fkey` FOREIGN KEY (`casoId`) REFERENCES `Caso`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
