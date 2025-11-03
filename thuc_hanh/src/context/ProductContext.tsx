import React, { createContext, useContext, useReducer, ReactNode } from "react";
import { Product } from "../types";
import { initialProducts } from "../data/initialProducts";
import { v4 as uuidv4 } from "uuid";

type State = { products: Product[] };
type Action =
  | { type: "ADD"; payload: Omit<Product, "id"> }
  | { type: "UPDATE"; payload: Product }
  | { type: "DELETE"; payload: { id: string } };

const ProductContext = createContext<
  { state: State; dispatch: React.Dispatch<Action> } | undefined
>(undefined);

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case "ADD": {
      const newProduct: Product = { id: uuidv4(), ...action.payload };
      return { ...state, products: [newProduct, ...state.products] };
    }
    case "UPDATE": {
      return {
        ...state,
        products: state.products.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
    }
    case "DELETE": {
      return {
        ...state,
        products: state.products.filter((p) => p.id !== action.payload.id),
      };
    }
    default:
      return state;
  }
};

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, { products: initialProducts });
  return (
    <ProductContext.Provider value={{ state, dispatch }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error("useProducts must be used within ProductProvider");
  return ctx;
};
