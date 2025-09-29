interface CartItem {
  id: number;
  name: string;
  product: {
    id: number;
    name: string;
    description?: string;
    metadata: {
      createdAt: string;
      categories: string[];
    };
  };
  tags: { id: number; label: string; value: string }[];
}

type IsCompoundPath<T extends string> = T extends `${string}.${string}`
  ? true
  : T extends `${string},${string}`
  ? true
  : false;

type SplitNestedPath<Path extends string> =
  Path extends `${infer Parent}.${infer Child}`
    ? [Parent, Child]
    : "unreachable";

type PickDeep<T, Paths extends string> = T extends any[]
  ? PickDeep<T[number], Paths>[]
  : {
      [P in Paths]: IsCompoundPath<P> extends false
        ? P extends keyof T
          ? T[P]
          : "error"
        : SplitNestedPath<P>[0] extends keyof T
        ? PickDeep<T[P], SplitNestedPath<P>[1]>
        : "error";
    };

const t: PickDeep<
  CartItem,
  | "id"
  | "name"
  | "price"
  | "price2"
  | "product.id" // , name, metadata.categories
  | "tags.id, value"
> = {} as any;
