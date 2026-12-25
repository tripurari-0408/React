import { useState } from "react";
import "./input.css";

function Card() {
  const [name, setName] = useState("");
  const [position, setPosition] = useState("");
  const [company, setCompany] = useState("");
  const [image, setImage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (name.trim() === "") return;

    setIsSubmitted(true);
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];

    if (!file) {
      setImage("");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => setImage(String(reader.result));
    reader.readAsDataURL(file);
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Enter your Job-role"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="text"
          placeholder="Enter your company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="border p-2 rounded"
        />
        <input
          type="file"
          placeholder="Upload your Photograph"
          accept="image/*"
          onChange={handleImageChange}
          className="border p-2 rounded"
        />

        <button type="submit" className="bg-blue-600 text-white p-2 rounded">
          Submit
        </button>
      </form>

      {isSubmitted && (
        <div className="id-card w-full h-full justify-end max-w-md mx-auto shadow-md rounded-lg px-2 py-2 my-2 bg-gray-800 text-red-300 items-center gap-4">
          {image && (
            <div className="w-24 rounded-lg">
              <img src={image} alt="Profile" />
            </div>
          )}

          <div className="text-xl text-center font-semibold">
            <p>{name}</p>
            <p>{position}</p>
            <p>{company}</p>
          </div>

          <a
            href="https://linkedin.com/in/tripurari0408"
            target="_blank"
            rel="noreferrer"
            className="w-auto px-3 py-3 font-bold rounded-2xl mt-auto baseline-last bg-amber-950"
          >
            Contact
          </a>
        </div>
      )}
    </>
  );
}

export default Card;
