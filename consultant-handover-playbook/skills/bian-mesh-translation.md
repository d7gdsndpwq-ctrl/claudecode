# BIAN ↔ Mesh Translation

## What it is
Mapping BIAN service domains (the bank's process-oriented reference
architecture) onto data mesh domains (organised around data ownership and
consumption, not process). They are not the same decomposition, and forcing
a 1:1 mapping is the single most common design mistake in banks running
both frameworks at once.

## When to use it
- Standing up a new data mesh domain and deciding which BIAN service
  domain(s) it should align to.
- When architects argue past each other because one is reasoning in BIAN
  process terms and the other in mesh data-ownership terms.
- Reviewing a proposed data product for domain boundary conformance.

## Worked example
BIAN has separate service domains for **Party Reference Data Directory**,
**Customer Relationship Management**, and **Product Deployment** — each
modelling a distinct *capability*. A literal 1:1 mapping would create three
separate data products all substantially about "the customer," each
maintaining its own copy of core party attributes — exactly the duplication
mesh is meant to eliminate.

Translation actually applied:
- One **Party** data product, owned by the domain that is the true system
  of record for identity attributes (name, LEI, address, KYC status),
  serving all three BIAN service domains as consumers.
- The **Customer Relationship Management** and **Product Deployment**
  service domains keep their own data products for what's genuinely theirs
  (relationship history, product holdings) but reference Party by key
  rather than duplicating its attributes.
- The rule used to decide "does this need its own data product or does it
  reference an existing one": if BIAN treats it as a separate capability
  *and* it has attributes no other domain can attest to, it's a new
  product; if it's the same attributes viewed through a different process
  lens, it's a reference, not a copy.

This is also why BIAN service domain names make poor data product names —
the product is "Party," not "Party Reference Data Directory Service" — the
BIAN name describes the capability, the mesh product describes the data.

## 5-minute practice drill
Take two BIAN service domains you know are both "about" the same business
concept (e.g. Party and Customer Case Management, or Product Deployment
and Product Directory). Write one line: do they need separate data
products, or does one reference the other's key? Justify with the "same
attributes, different lens" test above.
