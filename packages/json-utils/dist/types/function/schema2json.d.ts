/** 根据字段期望的值类型分派转换逻辑，将传入的数据与 Schema 合并。 */
export type SchemaValue<S> = S extends {
  type: 'object';
  properties: infer Props;
}
  ? {
      [K in keyof Props]: SchemaValue<Props[K]>;
    }
  : S extends {
        type: 'array';
        items: infer Item;
      }
    ? SchemaValue<Item>[]
    : S extends {
          type: 'boolean';
        }
      ? boolean
      : S extends {
            type: 'number' | 'slider';
          }
        ? number | undefined
        : S extends {
              type:
                | 'input'
                | 'textarea'
                | 'url'
                | 'color'
                | 'date'
                | 'date-time'
                | 'time';
            }
          ? string | undefined
          : S extends {
                type: 'json';
                jsonKind: 'array';
              }
            ? import('./json2schema').JSONValue[]
            : S extends {
                  type: 'json';
                }
              ? import('./json2schema').JSONValue
              : S extends {
                    type: 'select';
                    multiple: true;
                  }
                ? unknown[] | undefined
                : S extends {
                      default: infer Default;
                    }
                  ? Default
                  : unknown;
export declare function schema2json<
  S extends {
    type: string;
  },
>(jsonSchema: S, jsonData?: unknown): SchemaValue<S>;
