import { useState } from "react"

function App() {
  const [color, setColor] = useState("olive")

  return (
    <div
      style={{
        backgroundColor: color,
        minHeight: "100vh",
        width: "100%",
        transition: "background-color 200ms",
      }}>
      <div
        style={{
          position: "fixed",
          bottom: "3rem",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          padding: "0 0.5rem",
        }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.75rem",
            padding: "0.5rem 0.75rem",
            backgroundColor: "white",
            borderRadius: "9999px",
            boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.25)",
          }}>
          <button
            type="button"
            style={{
              outline: "none",
              border: "none",
              padding: "0.25rem 1rem",
              borderRadius: "9999px",
              color: "white",
              backgroundColor: "#ff0000",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.25)",
              cursor: "pointer",
            }}
            onClick={() => setColor("red")}
          >
            red
          </button>
          <button
            type="button"
            style={{
              outline: "none",
              border: "none",
              padding: "0.25rem 1rem",
              borderRadius: "9999px",
              color: "white",
              backgroundColor: "#0004ff",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.25)",
              cursor: "pointer",
            }}
            onClick={() => setColor("blue")}
          >
            blue
          </button>
                    <button
            type="button"
            style={{
              outline: "none",
              border: "none",
              padding: "0.25rem 1rem",
              borderRadius: "9999px",
              color: "white",
              backgroundColor: "#2fff00",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.25)",
              cursor: "pointer",
            }}
            onClick={() => setColor("green")}
          >
            green
          </button>
                    <button
            type="button"
            style={{
              outline: "none",
              border: "none",
              padding: "0.25rem 1rem",
              borderRadius: "9999px",
              color: "white",
              backgroundColor: "#e1ff00",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.25)",
              cursor: "pointer",
            }}
            onClick={() => setColor("yellow")}
          >
            yellow
          </button>
                    <button
            type="button"
            style={{
              outline: "none",
              border: "none",
              padding: "0.25rem 1rem",
              borderRadius: "9999px",
              color: "white",
              backgroundColor: "#000000",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.25)",
              cursor: "pointer",
            }}
            onClick={() => setColor("black")}
          >
            black
          </button>
                    <button
            type="button"
            style={{
              outline: "none",
              border: "none",
              padding: "0.25rem 1rem",
              borderRadius: "9999px",
              color: "white",
              backgroundColor: "#ffffff",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.25)",
              cursor: "pointer",
            }}
            onClick={() => setColor("white")}
          >
            white
          </button>
                    <button
            type="button"
            style={{
              outline: "none",
              border: "none",
              padding: "0.25rem 1rem",
              borderRadius: "9999px",
              color: "white",
              backgroundColor: "#ff00ae",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.25)",
              cursor: "pointer",
            }}
            onClick={() => setColor("pink")}
          >
            pink
          </button>          
        </div>
      </div>

      {/*
      <div className="w-full h-screen duration-200"
      style={{backgroundColor: color}}
      >
        <div className="fixed flex flex-wrap justify-center bottom-12 insert-x-0 px-2"></div>
        <div className="fixed flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2">
        </div>
        // this is not working
      </div>
      */}
    </div>
  )
}

export default App
