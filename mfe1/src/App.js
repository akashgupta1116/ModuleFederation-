import React, { useEffect, useState } from "react";
import NewApp from "app2/App";

const productsData = [
  {
    id: 1,
    name: "Apple",
    inCart: false, // 1 -> product listing, 2 -> cart
  },
  {
    id: 2,
    name: "banana",
    inCart: false,
  },
];

const App = () => {
  const [products, setProducts] = useState(productsData);

  const clickHandler = (product) => {
    setProducts((prev) => {
      return prev.map((item) => {
        if (item.id == product.id) {
          item.inCart = !item.inCart;
        }
        return item;
      });
    });

    console.log("product", product);

    const event = new CustomEvent("product", {
      detail: {
        product,
      },
    });

    dispatchEvent(event);
  };
  return (
    <>
      <div
        style={{
          width: "100vw",
          backgroundColor: "yellow",
          height: "200px",
        }}
      >
        <h1
          style={{
            display: "flex",
            justifyContent: "center",
          }}
        >
          Product Listing
        </h1>
        <div
          style={{
            width: "80%",
            margin: "auto",
          }}
        >
          {products.map((item) => {
            return (
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-around",
                  alignItems: "center",
                  border: "1px solid lightgray",
                  marginTop: "5px",
                  borderRadius: "10px",
                }}
              >
                <p>{item.name}</p>
                <button
                  onClick={() => clickHandler(item)}
                  style={{
                    height: "30px",
                    backgroundColor: "black",
                    color: "white",
                    border: "1px solid lightgray",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  {item.inCart ? "Remove from cart" : "Add to cart"}
                </button>
              </div>
            );
          })}
        </div>
      </div>
      <NewApp />
    </>
  );
};

export default App;
