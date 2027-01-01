# STR business rules — first release

## Inventory is a ledger

Every stock change must be recorded in `stock_movements`. The product's `current_stock` is a cached balance updated in the same SQLite transaction as the movement. Never silently overwrite a product balance.

## Stock effects

| Event | Stock effect |
|---|---|
| Confirm supplier purchase | Increase stock |
| Confirm customer invoice | Decrease stock |
| Save or edit draft invoice | No stock effect |
| Create or edit quotation | No stock effect |
| Convert accepted quotation to invoice | Decrease stock once, when invoice is confirmed |
| Cancel confirmed invoice | Reverse its sale movements and restore stock |
| Cancel confirmed purchase | Reverse its purchase movements, subject to stock validation |
| Sales return | Increase stock after return is accepted |
| Purchase return | Decrease stock after return is accepted |
| Manual adjustment | Apply signed quantity with mandatory reason |

## Transaction safety

1. Validate every line item and available quantity before confirming a sale.
2. Insert/update the invoice, its lines, stock movements and cached product balances inside one SQLite transaction.
3. If any line fails, roll back the whole transaction.
4. Never allow duplicate stock posting for the same source line.
5. Editing a confirmed invoice reverses the old stock effect and applies the new effect atomically.
6. Cancellation is reversible through compensating ledger entries; do not delete historical stock movements.
7. Default policy is to block negative stock. A future business setting may allow it explicitly.
8. Quotation conversion must store the resulting invoice ID and must not post stock twice.

## Money and quantities

- Store monetary values as integer paise to avoid floating-point rounding.
- Store quantity as REAL to support fractional units where the business sells by weight/length.
- Store GST rates as basis points (for example, 18% = 1800).
- Keep purchase rate, selling rate and the actual transaction line price separate.

## Initial implementation order

1. Product/category and unit management.
2. Opening stock entry and stock ledger.
3. Supplier and purchase entry.
4. Customer and invoice entry.
5. Quotation workflow and conversion.
6. Payments, outstanding balances and reports.
