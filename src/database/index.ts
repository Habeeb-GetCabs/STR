import { Capacitor } from '@capacitor/core'
import { CapacitorSQLite, SQLiteConnection, type SQLiteDBConnection } from '@capacitor-community/sqlite'
import schema from './migrations/001_initial_schema.sql?raw'
import units from './migrations/002_custom_units.sql?raw'
import catalogue from './migrations/003_str_enterprises_catalogue.sql?raw'
import indicativePrices from './migrations/004_indicative_market_prices.sql?raw'

const connection = new SQLiteConnection(CapacitorSQLite)
let database: SQLiteDBConnection | null = null

export async function getDatabase() {
  if (database) return database
  if (!Capacitor.isNativePlatform()) throw new Error('The local database is currently available in the Android app. Web preview mode is not connected to a database.')
  // Reuse a connection already registered by the native SQLite plugin.
  // This prevents "Connection ... already exists" after app reloads/resume.
  const consistency = await connection.checkConnectionsConsistency()
  const existing = await connection.isConnection('str_business_manager', false)
  if (consistency.result && existing.result) {
    database = await connection.retrieveConnection('str_business_manager', false)
  } else {
    database = await connection.createConnection('str_business_manager', false, 'no-encryption', 1, false)
  }
  if (!(await database.isDBOpen()).result) await database.open()
  await database.execute(schema)
  await database.execute(units)
  await database.execute(catalogue)
  await database.execute(indicativePrices)
  return database
}

export async function listProducts() {
  const db = await getDatabase()
  const result = await db.query(`SELECT p.*, c.name AS category_name FROM products p LEFT JOIN categories c ON c.id=p.category_id WHERE p.is_active=1 ORDER BY p.name COLLATE NOCASE`)
  return result.values ?? []
}

export async function listUnits() {
  const db = await getDatabase()
  const result = await db.query('SELECT id,name,symbol FROM units WHERE is_active=1 ORDER BY is_system DESC,name COLLATE NOCASE')
  return result.values ?? []
}

export async function addUnit(name: string, symbol: string) {
  const db = await getDatabase()
  const id = crypto.randomUUID()
  await db.run('INSERT INTO units(id,name,symbol,is_system) VALUES(?,?,?,0)', [id,name.trim(),symbol.trim()])
}

export async function addProduct(input: {name:string;sku:string;category:string;unit:string;purchase:number;selling:number;stock:number;minimum:number}) {
  const db = await getDatabase()
  const id = crypto.randomUUID()
  const categoryId = input.category.trim() ? crypto.randomUUID() : null
  await db.execute('BEGIN TRANSACTION')
  try {
    if (categoryId) await db.run('INSERT OR IGNORE INTO categories(id,name) VALUES(?,?)',[categoryId,input.category.trim()])
    let resolvedCategory: string | null = null
    if (input.category.trim()) {
      const found = await db.query('SELECT id FROM categories WHERE name=? COLLATE NOCASE',[input.category.trim()])
      resolvedCategory = found.values?.[0]?.id ?? categoryId
    }
    await db.run(`INSERT INTO products(id,sku,name,category_id,unit,purchase_price_paise,selling_price_paise,current_stock,minimum_stock) VALUES(?,?,?,?,?,?,?,?,?)`,
      [id,input.sku.trim() || null,input.name.trim(),resolvedCategory,input.unit,Math.round(input.purchase*100),Math.round(input.selling*100),input.stock,input.minimum])
    if (input.stock > 0) await db.run(`INSERT INTO stock_movements(id,product_id,movement_type,quantity_delta,balance_after,source_type,reason) VALUES(?,?,'opening',?,?, 'opening','Opening stock')`,
      [crypto.randomUUID(),id,input.stock,input.stock])
    await db.execute('COMMIT')
  } catch (error) {
    await db.execute('ROLLBACK')
    throw error
  }
}

export async function updateProduct(id: string, input: {name:string;sku:string;category:string;unit:string;purchase:number;selling:number;stock:number;minimum:number}) {
  const db = await getDatabase()
  let categoryId: string | null = null
  if (input.category.trim()) {
    const found = await db.query('SELECT id FROM categories WHERE name=? COLLATE NOCASE',[input.category.trim()])
    categoryId = found.values?.[0]?.id ?? crypto.randomUUID()
    if (!found.values?.[0]) await db.run('INSERT INTO categories(id,name) VALUES(?,?)',[categoryId,input.category.trim()])
  }
  await db.run('UPDATE products SET name=?,sku=?,category_id=?,unit=?,purchase_price_paise=?,selling_price_paise=?,minimum_stock=?,updated_at=CURRENT_TIMESTAMP WHERE id=?',
    [input.name.trim(),input.sku.trim()||null,categoryId,input.unit,Math.round(input.purchase*100),Math.round(input.selling*100),input.minimum,id])
}

export async function inventorySummary() {
  const db = await getDatabase()
  const total = await db.query('SELECT COUNT(*) AS count, COALESCE(SUM(current_stock*purchase_price_paise),0) AS stock_value FROM products WHERE is_active=1')
  const low = await db.query('SELECT COUNT(*) AS count FROM products WHERE is_active=1 AND current_stock<=minimum_stock')
  return { products: total.values?.[0]?.count ?? 0, stockValue: (total.values?.[0]?.stock_value ?? 0)/100, lowStock: low.values?.[0]?.count ?? 0 }
}
