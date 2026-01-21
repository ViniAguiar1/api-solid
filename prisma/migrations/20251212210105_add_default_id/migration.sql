-- Adiciona DEFAULT gen_random_uuid() para as colunas id
ALTER TABLE "users" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();
ALTER TABLE "check_ins" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();
ALTER TABLE "gyms" ALTER COLUMN "id" SET DEFAULT gen_random_uuid();
