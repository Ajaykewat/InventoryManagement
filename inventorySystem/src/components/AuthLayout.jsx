import React from "react";

const styles = {
  container: {
    display: "flex",
    flexDirection: "row",
    width: "100vw",
    height: "100vh",
  },
  //   imageSide: {
  //     width: "50%",
  //     height: "100%",
  //     backgroundImage:
  //       "url('https://media.istockphoto.com/id/517188688/photo/mountain-landscape.jpg?s=612x612&w=0&k=20&c=A63koPKaCyIwQWOTFBRWXj_PwCrR4cEoOw2S9Q7yVl8=')", // replace with your image path
  //     backgroundSize: "cover",
  //     backgroundPosition: "center",
  //   },
  uiSide: {
    width: "100%",
    height: "100%",
  },
};

function AuthLayout({ header, message, inputs = [], showBtn, btnName }) {
  //   return (
  //     <div style={styles.container}>
  //       <div style={styles.imageSide}></div>
  //       <div style={styles.uiSide}>{children}</div>
  //     </div>
  //   );

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        width: "100vw",
        height: "100vh",
        backgroundColor: "#f9f9f9",
        backgroundImage:
          "url('https://img.freepik.com/free-photo/abstract-gradient-background-with-grain-texture_84443-2838.jpg?semt=ais_hybrid&w=740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: 12,
          padding: "40px 50px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
          width: "80%",
          maxWidth: 400,
        }}
      >
        <h1
          style={{
            textAlign: "center",
            marginBottom: 10,
            color: "#333",
          }}
        >
          {header}
        </h1>
        <p
          style={{
            textAlign: "center",
            color: "#777",
            marginBottom: 30,
            fontSize: 14,
          }}
        >
          {message}
        </p>

        {inputs?.length > 0 &&
          inputs?.map((item, index) => (
            <div key={index} style={{ marginBottom: 20, width: "100%" }}>
              <label
                style={{
                  color: "#333",
                  fontSize: 16,
                  fontWeight: "600",
                  marginBottom: 6,
                  display: "block",
                }}
              >
                {item?.label}
              </label>
              <input
                type={item?.type}
                placeholder={item?.placeholder}
                style={{
                  width: "100%",
                  height: 40,
                  borderRadius: 6,
                  border: "1px solid #FFFEFE",
                  padding: "0 10px",
                  fontSize: 14,
                  backgroundColor: "gray",
                  color: "#ffffff",
                }}
              />
            </div>
          ))}
        {showBtn && (
          <button
            style={{
              width: "100%",
              height: 45,
              border: "none",
              borderRadius: 6,
              backgroundColor: "#4f46e5",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: 16,
              transition: "background 0.3s",
            }}
            onMouseOver={(e) =>
              (e.currentTarget.style.backgroundColor = "#4338ca")
            }
            onMouseOut={(e) =>
              (e.currentTarget.style.backgroundColor = "#4f46e5")
            }
          >
            {btnName}
          </button>
        )}
      </div>
    </div>
  );
}

export default AuthLayout;
