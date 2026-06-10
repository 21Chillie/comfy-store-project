import { type RouteConfig, index, layout, route } from "@react-router/dev/routes";

export default [
  route("/", "./layouts/main-layout.tsx", [
    index("./routes/home.tsx"),
    route("about", "./routes/about.tsx"),
    route("products", "./routes/products.tsx"),
    route("products/:id", "./routes/single-product.tsx"),
    route("cart", "./routes/cart.tsx"),
    route("orders", "./routes/orders.tsx"),
    route("checkout", "./routes/checkout.tsx"),
  ]),

  layout("./layouts/auth-layout.tsx", [
    route("login", "./routes/login.tsx"),
    route("register", "./routes/register.tsx"),
  ]),
] satisfies RouteConfig;
