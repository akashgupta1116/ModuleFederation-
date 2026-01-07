import React, { useEffect, useState } from "react";

const App = () => {
  const [product, setProducts] = useState([]);

  useEffect(() => {
    window.addEventListener("product", (e) => {
      console.log("e--", e);
      setProducts((prev)=> {
        return [...prev, e.detail.product]
      });
    });
  }, []);

  return (
    <div
      style={{
        width: "100vw",
        backgroundColor: "pink",
        height: "200px",
      }}
    >
      <h1
        style={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        Cart
      </h1>
      <div
        style={{
          width: "80%",
          margin: "auto",
        }}
      >
        {product.map((item) => {
          return (
            <div
              style={{
                display: "flex",
                justifyContent: "space-around",
                alignItems: "center",
                border: "1px solid gray",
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
                Remove from cart
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
