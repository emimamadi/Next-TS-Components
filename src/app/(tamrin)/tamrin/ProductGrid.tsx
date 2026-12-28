import ProductList from "./ProductList";

type DemoProduct = {
  id: number;
  title: string;
};

export async function getData(): Promise<DemoProduct[]> {
  try {
    const response = await fetch("https://dummyjson.com/products", {
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      throw new Error(`Failed to load products (${response.status}).`);
    }

    const data: unknown = await response.json();
    const products =
      typeof data === "object" &&
      data !== null &&
      "products" in data &&
      Array.isArray(data.products)
        ? data.products
        : [];

    return products.filter(
      (item): item is DemoProduct =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as Record<string, unknown>).id === "number" &&
        typeof (item as Record<string, unknown>).title === "string",
    );
  } catch (error) {
    console.error("Unable to load the demo product grid.", error);
    return [];
  }
}

export const ProductGrid = async () => {
  const allData = await getData();
  return <ProductList allData={allData} />;
};
