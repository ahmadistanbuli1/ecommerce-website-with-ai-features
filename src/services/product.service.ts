import axios from "axios";
import type { GetProductsResponse, ProductDTO } from "@/interfaces";

export const productService = {
  getAllProducts: async (): Promise<ProductDTO[]> => {
    const { data } = await axios.get<GetProductsResponse>("/api/products");
    return data.products;
  },
};
