import React from "react";
import Image from "next/image";

import carimage from "@/app/assets/Screenshot (239).png";
import satvikimage from "@/app/assets/Screenshot (173).png";
import portimage from "@/app/assets/Screenshot (243).png";

const page = () => {
  const projects = [
    {
      id: 1,
      title: "Car Rent App",
      description: "Car rental UI built with React",
      tech: ["React", "Bootstrap"],
      image: carimage,
    },
    {
      id: 2,
      title: "Satvik Clothing",
      description: "MERN e-commerce application",
      tech: ["MongoDB", "Express", "React", "Node"],
      image: satvikimage,
    },
    {
      id: 3,
      title: "Portfolio",
      description: "Next.js personal portfolio",
      tech: ["Next.js", "Bootstrap"],
      image: portimage,
    },
  ];

  return (
    <div className="container">
      <div className="row">
        {projects.map((val) => (
          <div key={val.id} className="col-md-4 mt-5">
            <div className="card h-100">

              <Image
                src={val.image}
                alt={val.title}
                width={500}
                height={300}
                className="img-fluid"
              />

              <div className="card-body text-center">
                <h5>{val.title}</h5>
                <p>{val.description}</p>

                {val.tech.map((t, i) => (
                  <span key={i} className="badge bg-primary me-1">
                    {t}
                  </span>
                ))}
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default page;
