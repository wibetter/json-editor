/**
 * 根据jsonData生成一份对应的jsonSchema
 * */
export type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | {
      [key: string]: JSONValue;
    };
export interface FieldSchema {
  type: string;
  title?: string;
  default?: unknown;
  [option: string]: unknown;
}
export type InferredSchema<T> = FieldSchema &
  (T extends readonly (infer Item)[]
    ? | {
          type: 'array';
          items: InferredSchema<Item>;
        }
      | {
          type: 'select';
          multiple: true;
        }
      | {
          type: 'json';
          jsonKind: 'array';
        }
    : T extends object
      ? {
          type: 'object';
          properties: {
            [K in keyof T]: InferredSchema<T[K]>;
          };
          propertyOrder: string[];
        }
      : T extends number
        ? {
            type: 'number';
          }
        : T extends boolean
          ? {
              type: 'boolean';
            }
          : T extends null
            ? {
                type: 'json';
                default: null;
              }
            : {
                type:
                  | 'input'
                  | 'textarea'
                  | 'url'
                  | 'color'
                  | 'date'
                  | 'date-time'
                  | 'time';
              });
export declare function json2schema<T>(jsonData: T): InferredSchema<T>;
