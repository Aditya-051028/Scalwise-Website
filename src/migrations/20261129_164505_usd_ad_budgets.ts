import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "leads" ALTER COLUMN "monthly_ad_budget" SET DATA TYPE text;
  UPDATE "leads" SET "monthly_ad_budget" = CASE "monthly_ad_budget"
    WHEN 'Under ₹50,000' THEN 'Under $1,000'
    WHEN '₹50,000 – ₹2,00,000' THEN '$1,000 – $3,000'
    WHEN '₹2,00,000 – ₹5,00,000' THEN '$3,000 – $10,000'
    WHEN '₹5,00,000+' THEN '$3,000 – $10,000'
    ELSE "monthly_ad_budget" END;
  DROP TYPE "public"."enum_leads_monthly_ad_budget";
  CREATE TYPE "public"."enum_leads_monthly_ad_budget" AS ENUM('Not yet spending', 'Under $1,000', '$1,000 – $3,000', '$3,000 – $10,000', '$10,000+');
  ALTER TABLE "leads" ALTER COLUMN "monthly_ad_budget" SET DATA TYPE "public"."enum_leads_monthly_ad_budget" USING "monthly_ad_budget"::"public"."enum_leads_monthly_ad_budget";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "leads" ALTER COLUMN "monthly_ad_budget" SET DATA TYPE text;
  UPDATE "leads" SET "monthly_ad_budget" = CASE "monthly_ad_budget"
    WHEN 'Under $1,000' THEN 'Under ₹50,000'
    WHEN '$1,000 – $3,000' THEN '₹50,000 – ₹2,00,000'
    WHEN '$3,000 – $10,000' THEN '₹2,00,000 – ₹5,00,000'
    WHEN '$10,000+' THEN '₹5,00,000+'
    ELSE "monthly_ad_budget" END;
  DROP TYPE "public"."enum_leads_monthly_ad_budget";
  CREATE TYPE "public"."enum_leads_monthly_ad_budget" AS ENUM('Not yet spending', 'Under ₹50,000', '₹50,000 – ₹2,00,000', '₹2,00,000 – ₹5,00,000', '₹5,00,000+');
  ALTER TABLE "leads" ALTER COLUMN "monthly_ad_budget" SET DATA TYPE "public"."enum_leads_monthly_ad_budget" USING "monthly_ad_budget"::"public"."enum_leads_monthly_ad_budget";`)
}
