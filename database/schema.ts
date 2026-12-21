import { createHash } from "node:crypto";
import type { Document } from "mongodb";
import model from "../docs/06-system-design/mongo-data-model.json" with { type: "json" };

type Field = { name: string; type: string; presence: string };
const shapes = new Map(model.shapes.map((shape) => [shape.name, shape.fields]));

function objectSchema(fields: Field[]): Document {
  return {
    bsonType: "object", additionalProperties: false,
    required: fields.filter((field) => field.presence === "R").map((field) => field.name),
    properties: Object.fromEntries(fields.map((field) => [field.name, typeSchema(field.type)])),
  };
}

function typeSchema(type: string): Document {
  if (type.startsWith("Nullable")) return { anyOf: [{ bsonType: "null" }, typeSchema(type.slice(8))] };
  if (type.startsWith("List<")) {
    const itemType = type.slice(5, -1);
    return { bsonType: "array", items: typeSchema(itemType), ...(itemType.startsWith("Ref<") ? { uniqueItems: true } : {}) };
  }
  if (type.startsWith("Ref<") || type === "ObjectId") return { bsonType: "objectId" };
  if (type.startsWith("Shape<")) {
    const fields = shapes.get(type.slice(6, -1));
    if (!fields) throw new Error("UNKNOWN_DESIGN_SHAPE");
    return objectSchema(fields);
  }
  if (type.startsWith("Enum<")) return { bsonType: "string", enum: type.slice(5, -1).split(",") };
  const primitives: Record<string, Document> = {
    String: { bsonType: "string" }, Bool: { bsonType: "bool" }, Date: { bsonType: "date" },
    Int32: { bsonType: "int" }, Int64: { bsonType: "long" },
    MoneyVND: { bsonType: "long", minimum: 0, maximum: 999999999999 },
    Qty: { bsonType: "int", minimum: 0, maximum: 1000000 },
    SignedQty: { bsonType: "int", minimum: -1000000, maximum: 1000000 },
  };
  if (!primitives[type]) throw new Error("UNKNOWN_DESIGN_TYPE");
  return primitives[type];
}

function indexKeys(keys: Record<string, unknown>): Record<string, 1 | -1> {
  const result: Record<string, 1 | -1> = {};
  for (const [key, direction] of Object.entries(keys)) {
    if (direction !== 1 && direction !== -1) throw new Error("UNSUPPORTED_INDEX_DIRECTION");
    result[key] = direction;
  }
  return result;
}

export const collectionDefinitions = model.collections.map((collection) => ({
  name: collection.name,
  validator: collection.name === "inventory"
    ? { $and: [{ $jsonSchema: objectSchema([...model.common_fields, ...collection.fields]) }, { $expr: { $gte: ["$q", "$r"] } }] }
    : { $jsonSchema: objectSchema([...model.common_fields, ...collection.fields]) },
  indexes: collection.indexes.map((index) => ({
    name: index.name, key: indexKeys(index.keys), unique: index.unique,
    ...(index.partial ? { partialFilterExpression: index.partial } : {}),
  })),
}));

export const migrationVersion = "0001-core-schema";
export const migrationChecksum = createHash("sha256").update(JSON.stringify(collectionDefinitions)).digest("hex");
