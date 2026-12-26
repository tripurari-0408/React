import { useState } from "react";
import "./App.css";

function App() {
  const [nav, setNav] = useState(false);
  return (
    <>
      <head className="w-full bg-gray-800 flex items-center gap-y-4 gap-x-4 rounded-l p-6 dark:bg-gray-800 ">
        <img
          src="https://m.media-amazon.com/images/I/41QV66lfWfL._AC_SL1080_.jpg"
          alt="Logo"
          className="w-12 h-12 object-cover rounded-full"
        />
        <h1 className="text-xl text-black-000 text-white ">Articles</h1>
        <button className="md:hidden text-3xl" onClick={() => setNav(!nav)}>
          {nav ? "✕" : "☰"}
        </button>
        {nav && (
          <ul className="md:hidden flex flex-col gap-4 mt-4">
            <li>
              <a href="#home" onClick={() => setNav(false)}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" onClick={() => setNav(false)}>
                About
              </a>
            </li>
            <li>
              <a href="#services" onClick={() => setNav(false)}>
                Services
              </a>
            </li>
            <li>
              <a href="#contact" onClick={() => setNav(false)}>
                Contact
              </a>
            </li>
          </ul>
        )}

        <div className=" space-x-4 static hidden md:flex gap-8">
          <a
            href="/home"
            className="border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white px-4 hover:bouder-transparent rounded-sm"
          >
            HOME
          </a>
          <a
            href="/ourTeam"
            className="border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white px-4 hover:bouder-transparent rounded-sm"
          >
            OUR TEAM
          </a>
          <a
            href="/Projects"
            className="border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white px-4 hover:bouder-transparent rounded-sm"
          >
            PROJECTS
          </a>
          <a
            href="/Contact"
            className="border-blue-200 text-blue-600 hover:bg-blue-600 hover:text-white px-4 hover:bouder-transparent rounded-sm"
          >
            CONTACT
          </a>
        </div>
        <div className="p-6 fixed right-0">
          <input
            className="bg-white"
            type="text"
            placeholder="Search quary..."
          />
          <button className="border-pink-200 bg-black text-pink-600 hover:bg-pink-600 hover:text-black px-4 hover:bouder-transparent rounded-lg">
            Go!
          </button>
        </div>
      </head>
      <main className="rounded-sm p-0.5 flex">
        <div className="text-xl bg-green-800 max-w-8 pt-20">
          <ul className=" rotate-">
            <li>
              <a href="#Introduction">more</a>
            </li>
            <li>
              <a href="#more">Introduction</a>
            </li>
          </ul>
        </div>
        <section className="bg-gray-800 ">
          <h3 className="text-2xl font-bold text-blue-800 mb-3">
            TailwindCSS: Utility class
          </h3>
          <div
            className="text-2xl font-bold text-gray-200 m-3"
            id="Introduction"
          >
            Introductions
          </div>
          <p className="text-white text-base leading-7">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet sint
            veniam cumque! Quasi minima commodi optio, sequi quae asperiores
            saepe ducimus dolores in eaque voluptates? Ut nesciunt perspiciatis
            assumenda autem ea eveniet voluptatum at rerum laborum quae, debitis
            deleniti harum officiis iure laudantium facere aspernatur. Laborum
            omnis necessitatibus nisi corporis. Placeat minima ab quisquam
            impedit earum doloremque excepturi aperiam architecto.
          </p>
          <div className="text-2xl font-bold text-gray-200 m-3">Subsection</div>
          <p className="text-white text-base leading-7">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet sint
            veniam cumque! Quasi minima commodi optio, sequi quae asperiores
            saepe ducimus dolores in eaque voluptates? Ut nesciunt perspiciatis
            assumenda autem ea eveniet voluptatum at rerum laborum quae, debitis
            deleniti harum officiis iure laudantium facere aspernatur. Laborum
            omnis necessitatibus nisi corporis. Placeat minima ab quisquam
            impedit earum doloremque excepturi aperiam architecto.
          </p>
          <div className="text-2xl font-bold text-gray-200 m-3">
            Another Section
          </div>
          <p className="text-white text-base leading-7">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet sint
            veniam cumque! Quasi minima commodi optio, sequi quae asperiores
            saepe ducimus dolores in eaque voluptates? Ut nesciunt perspiciatis
            assumenda autem ea eveniet voluptatum at rerum laborum quae, debitis
            deleniti harum officiis iure laudantium facere aspernatur. Laborum
            omnis necessitatibus nisi corporis. Placeat minima ab quisquam
            impedit earum doloremque excepturi aperiam architecto.
          </p>
          <p className="text-white text-base leading-7">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            Consequatur eligendi repellendus id nostrum voluptatem. Labore eum
            repellendus esse nesciunt et ea, fugiat dignissimos quae porro totam
            dolore similique, modi reprehenderit enim ipsum nihil cum
            reiciendis! Iste, maiores maxime. Ratione fugiat reprehenderit,
            reiciendis inventore nostrum porro nulla accusantium nesciunt
            aliquam perferendis aliquid perspiciatis fuga voluptate! Sed ut
            earum eius quas sunt! Nisi, distinctio? Maiores accusamus mollitia
            laborum, neque consectetur iusto, earum quaerat obcaecati recusandae
            aspernatur numquam quibusdam facere debitis incidunt expedita rerum
            voluptatem amet! Eaque dolorem dignissimos in, quia accusamus
            aspernatur? Delectus quidem asperiores ducimus nisi molestias
            repellendus ea voluptatem quaerat reprehenderit! Fugit iure vel quam
            rerum mollitia aut atque exercitationem dignissimos ea quidem
            deleniti, aspernatur totam, voluptatibus minus similique culpa!
          </p>
          <div className="text-2xl font-bold text-gray-200 m-3" id="More">
            One More Section
          </div>
          <p className="text-white text-base leading-7"></p>
        </section>
        <menu className="min-w-3xs bg-green-800 text white m-0.5 ">
          <h3 className="text-4xl bg-green-950 m-4 justify-center underline flex flex-row rounded-md">
            Related
          </h3>
          <ul className="list-disc pl-5 m-1.5">
            <li>
              <a
                className="underline hover:text-blue-800"
                href="/projects/1"
                target="blank"
              >
                Art01
              </a>
            </li>
            <li>
              <a
                className="underline hover:text-blue-800"
                href="/projects/2"
                target="blank"
              >
                Art02
              </a>
            </li>
            <li>
              <a
                className="underline hover:text-blue-800"
                href="/projects/3"
                target="blank"
              >
                Art03
              </a>
            </li>
            <li>
              <a
                className="underline hover:text-blue-800"
                href="/projects/4"
                target="blank"
              >
                Art04
              </a>
            </li>
            <li>
              <a
                className="underline hover:text-blue-800"
                href="/projects/5"
                target="blank"
              >
                Art05
              </a>
            </li>
            <li>
              <a
                className="underline hover:text-blue-800"
                href="/projects/6"
                target="blank"
              >
                Art06
              </a>
            </li>
          </ul>
        </menu>
      </main>
      <footer className="bg-gray-900 text-white text-center p-5">
        <p>© 2026 MyWebsite. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
