import { syncSearchText } from "./catalog";
import { Product, Setting, Variant } from "./models";
import { PRODUCT_CORRECTIONS } from "./product-corrections";

const FLAG = "catalog.productCorrections.2026-11-29b";
const BACKUP = "catalog.productsBackup.2026-11-29";

/**
 * One pass. Copies every product and variant into a setting before any name,
 * photo, or address is changed. Prices and stock are not written.
 */
export async function applyProductCorrections(): Promise<{ done: boolean }> {
  if (!process.env.MONGODB_URI || process.env.NEXT_PHASE === "phase-production-build") return { done: false };
  const now = new Date().toISOString();
  const prior = await Setting.findOneAndUpdate(
    { _id: FLAG },
    { $setOnInsert: { value: { status: "running", at: now } } },
    { upsert: true, returnDocument: "before" },
  ).lean();
  const previous = (prior?.value ?? {}) as { status?: string };
  if (previous.status === "done") return { done: true };

  const backup = await Setting.findById(BACKUP).lean();
  if (!backup) {
    const products = await Product.find({}).lean();
    const variants = await Variant.find({}).lean();
    await Setting.create({ _id: BACKUP, value: { at: now, products, variants } });
  }

  const applied: { slug: string; name: string; newSlug?: string }[] = [];
  for (const row of PRODUCT_CORRECTIONS) {
    const product = await Product.findOne({ slug: row.slug }).lean();
    if (!product) continue;
    const set: Record<string, unknown> = {
      name_en: row.name,
      internalNote: `Photo check 2026-11-29. Card shows ${row.name}. Was: ${product.name_en}.`,
    };
    if (row.image) {
      set.images = [row.image];
      set.imageGeneric = false;
    }
    if (row.newSlug) {
      const taken = await Product.findOne({ slug: row.newSlug, _id: { $ne: product._id } }, "active").lean();
      if (taken && taken.active !== false) continue;
      if (taken) await Product.updateOne({ _id: taken._id }, { $set: { slug: `${row.newSlug}-retired` } });
      set.slug = row.newSlug;
    }
    await Product.updateOne({ _id: product._id }, { $set: set });
    await syncSearchText(String(product._id));
    applied.push({ slug: row.slug, name: row.name, newSlug: row.newSlug });
  }

  await Setting.updateOne({ _id: FLAG }, { $set: { value: { status: "done", at: new Date().toISOString(), applied } } });
  console.info(`Product photo check: ${applied.length} cards updated`);
  return { done: true };
}
