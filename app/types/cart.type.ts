export type CartStateType = {
  cartItems: ProductCartType[];
  numItemsInCart: number;
  cartTotal: number;
  shipping: number;
  tax: number;
  orderTotal: number;
};

export type ProductCartType = {
  cartID: string;
  company: string;
  image: string;
  price: number;
  productColor: string;
  productID: number;
  title: string;
  amount: number;
};
