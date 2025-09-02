import React from "react";

const categories = [
  {
    title: "Training Machines",
    image: "/images/banner9.jpg",
    link: "/shop?cat=machines",
  },
  {
    title: "Proteins",
    image: "/images/banner10.jpg",
    link: "/shop?cat=proteins",
  },
  {
    title: "Recipes",
    image: "/images/banner11.jpg",
    link: "/recettes",
  },
];

const CategorySection = () => {
  return (
    <div
      style={{
        background: "#fff",
        padding: "40px 0",
      }}
    >
    
      <h2
        className="category-title"
        style={{
          textAlign: "center",
          color: "#D23F57",
          fontWeight: "bold",
          fontSize: "2.3rem",
          letterSpacing: "2px",
          textTransform: "uppercase",
          marginBottom: "36px",
          position: "relative",
        }}
      >
  Discover Categories
        <span
          style={{
            display: "block",
            margin: "12px auto 0 auto",
            width: "60px",
            height: "4px",
            borderRadius: "2px",
            background:
              "linear-gradient(90deg, #D23F57 60%, #FFD600 100%)",
          }}
        ></span>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "32px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {categories.map((category, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              borderRadius: "18px",
              overflow: "hidden",
              boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              transition: "transform 0.3s, box-shadow 0.3s",
              border: "1.5px solid #eee",
              minHeight: "370px",
              justifyContent: "space-between",
            }}
            className="category-card"
          >
           
            <img
              src={category.image}
              alt={category.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderTopLeftRadius: "18px",
                borderTopRightRadius: "18px",
              }}
            />
         
            <div
              style={{
                padding: "24px 16px 32px 16px",
                textAlign: "center",
                width: "100%",
              }}
            >
              <h3
                style={{
                  fontSize: "1.2rem",
                  fontWeight: "bold",
                  color: "#222",
                  marginBottom: "18px",
                  letterSpacing: "1px",
                }}
              >
                {category.title}
              </h3>
              <a
                href={category.link}
                style={{
                  display: "inline-block",
                  padding: "10px 28px",
                  fontWeight: 600,
                  borderRadius: "24px",
                  background: "linear-gradient(90deg, #D23F57 60%, #FFD600 100%)",
                  color: "#fff",
                  border: "none",
                  textDecoration: "none",
                  fontSize: "1rem",
                  boxShadow: "0 2px 8px rgba(210,63,87,0.08)",
                  transition: "background 0.2s, color 0.2s",
                }}
              >
                See More
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySection;