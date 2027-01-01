# Product units

STR uses a user-manageable unit catalogue rather than a fixed list.

- Common units are preloaded (pieces, packets, boxes, kg, grams, litres, metres, dozens, rolls, bundles, and more).
- The owner can add a custom unit at any time by entering its display name and short symbol (for example, "Crates" / "crate").
- The owner can edit or deactivate custom units. A unit already used by a product or transaction must not be hard-deleted; old records must retain their original unit text.
- Product creation and editing must provide a unit dropdown with an **Add new unit** action.
- Product quantities, purchase quantities, invoice quantities and stock movements must use the product's selected unit consistently.
- Fractional quantities are supported (for example 0.5 kg or 1.25 metres).
- Do not automatically convert between different units. Conversion rules, if needed later, must be explicit and product-specific.
