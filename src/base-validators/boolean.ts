import { JSONSchema } from "@json-schema-tools/meta-schema";

export class BooleanValidationError implements Error {
  public name = "BooleanValidationError";
  public message: string;

  constructor(reason?: string) {
    this.message = reason || "always invalid";
  }
}


export default (schema: JSONSchema, d: any): true | BooleanValidationError => {
  if (typeof schema === "boolean") {
    if (schema === false) {
      return new BooleanValidationError();
    }

    return true;
  }

  if (typeof d !== "boolean") {
    return new BooleanValidationError("invalid data provided is not a valid boolean\nreason: not a boolean type");
  }

  return true;
}
