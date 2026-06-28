import request from "supertest";
import app from "../app.js";

let token;
let productId;

beforeAll(async () => {
  // const loginResponse = await request(app).post("/api/auth/login").send({
  //   email: "user@email.com",
  //   password: "strongPass123",
  // });

  const loginResponse = await request(app).post("/api/auth/login").send({
    email: "ana@example.com",
    password: "password1",
  });

  token = loginResponse.body.token;
});

describe("CRUD /api/products", () => {
  test("GET /api/products debe devolver un array", async () => {
    const response = await request(app)
      .get("/api/products")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test("POST /api/products debe crear un producto", async () => {
    const response = await request(app)
      .post("/api/products")
      .set("Authorization", `Bearer ${token}`)
      // .send({
      //   name: "Producto test CRUD",
      //   price: 1000,
      //   stock: 10,
      // });
      .send({
        title: "Producto test CRUD",
        price: 1000,
        description: "Descripción del producto test CRUD",
        stock: 10,
        category: "CualquierCategoría",
      });

    expect(response.status).toBe(201);
    expect(response.body.id).toBeDefined();
    expect(response.body.title).toBe("Producto test CRUD");
    // expect(response.body.name).toBe("Producto test CRUD");
    expect(response.body.price).toBe(1000);
    expect(response.body.stock).toBe(10);
    expect(response.body.description).toBe(
      "Descripción del producto test CRUD",
    );

    productId = response.body.id;
  });

  test("GET /api/products/:id debe devolver el producto creado", async () => {
    const response = await request(app).get(`/api/products/${productId}`);

    expect(response.status).toBe(200);
    expect(response.body.id).toBe(productId);
    //expect(response.body.name).toBe("Producto test CRUD");
    expect(response.body.title).toBe("Producto test CRUD");
    expect(response.body.description).toBe(
      "Descripción del producto test CRUD",
    );
  });

  test("PUT /api/products/:id debe actualizar el producto", async () => {
    const response = await request(app)
      .put(`/api/products/${productId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        //name: "Producto test actualizado",
        title: "Producto test actualizado",
        price: 2000,
        stock: 5,
        description: "Descripción del producto test actualizado",
        category: "CualquierCategoría",
      });

    expect(response.status).toBe(200);
    expect(response.body.product.id).toBe(productId);
    expect(response.body.product.title).toBe("Producto test actualizado");
    expect(response.body.product.price).toBe(2000);
    expect(response.body.product.stock).toBe(5);
    expect(response.body.product.description).toBe(
      "Descripción del producto test actualizado",
    );
    //expect(response.body.id).toBe(productId);
    // expect(response.body.name).toBe("Producto test actualizado");
    //expect(response.body.title).toBe("Producto test actualizado");
    //  expect(response.body.price).toBe(2000);
    //   expect(response.body.stock).toBe(5);
    //   expect(response.body.description).toBe("Descripción del producto test actualizado");
  });

  test("DELETE /api/products/:id debe eliminar el producto", async () => {
    const response = await request(app)
      .delete(`/api/products/${productId}`)
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
  });

  test("GET /api/products/:id debe responder 404 luego de eliminar", async () => {
    const response = await request(app).get(`/api/products/${productId}`);

    expect(response.status).toBe(404);
  });
});
