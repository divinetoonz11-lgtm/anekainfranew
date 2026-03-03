import React, { useState, useEffect } from "react";

const reviews = [
  {
    name: "GS Infrastructure Pvt. Ltd.",
    designation: "Project Execution Partner",
    text: "Aneka Infra has executed multiple large-scale infrastructure packages across our key development projects with exceptional structural precision. Their engineering approach reflects strong technical depth and disciplined execution methodology. The team maintained strict compliance with safety standards and quality benchmarks throughout every phase of construction. Site coordination and project management were handled in a highly systematic manner. Timelines were achieved without compromising build integrity. Their ability to manage complex infrastructure environments demonstrates dependable long-term partnership capability."
  },
  {
    name: "Rohan Builders India Pvt. Ltd.",
    designation: "Residential Development Division",
    text: "For several residential infrastructure components, Aneka Infra delivered structurally sound and quality-driven execution from foundation through finishing coordination. The team demonstrated consistent workmanship standards and strong on-site supervision. Their proactive planning reduced execution bottlenecks and enhanced project efficiency. Construction timelines were met with disciplined workflow management. The overall structural and finishing outcome aligned with our premium residential positioning. We consider them a reliable infrastructure execution partner."
  },
  {
    name: "WorkSpot Corporate Spaces",
    designation: "Commercial Infrastructure Client – Vashi",
    text: "Our corporate office development in Vashi was executed with premium finishing and meticulous detailing under Aneka Infra’s supervision. Civil execution, lobby development, and workspace structuring were managed seamlessly. The team maintained structured quality control processes throughout the build cycle. Coordination between contractors and consultants was handled professionally. The final infrastructure outcome aligned strongly with our corporate identity standards. Their disciplined execution reflects strong commercial project capability."
  },
  {
    name: "Rakesh Sharma",
    designation: "Hotel Owner – Pushkar",
    text: "Aneka Infra successfully delivered our 100+ room hotel and resort project in Pushkar with strong structural integrity and refined finishing execution. Hospitality infrastructure requires precision planning, durability standards, and aesthetic detailing, all of which were managed effectively. The team maintained timeline commitments without compromising construction quality. Guest areas, structural works, and service infrastructure were executed systematically. Their professional coordination and site discipline ensured smooth project completion. The overall outcome reflects premium hospitality-grade construction standards."
  },
  {
    name: "UrbanEdge Realty Group",
    designation: "Director – Projects",
    text: "Across civil infrastructure, commercial office developments, and hospitality construction, Aneka Infra has demonstrated consistent engineering excellence. Their structured project planning and execution workflow minimized risk and enhanced efficiency. Quality assurance protocols were maintained across all project stages. Complex structural works were delivered with technical accuracy and disciplined site management. The team’s ability to balance timeline adherence with construction integrity makes them a dependable long-term infrastructure partner."
  }
];

export default function Reviews() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Client Testimonials
        </h2>
        <p className="text-gray-600 mb-10">
          Trusted by leading infrastructure developers and corporate clients
        </p>

        <div className="bg-white p-8 rounded-2xl shadow-lg transition duration-500">
          <div className="text-yellow-500 mb-4 text-lg">
            ⭐⭐⭐⭐⭐
          </div>

          <p className="text-gray-700 leading-relaxed mb-6 text-sm md:text-base">
            {reviews[index].text}
          </p>

          <h4 className="font-semibold text-gray-900">
            {reviews[index].name}
          </h4>
          <span className="text-sm text-gray-500">
            {reviews[index].designation}
          </span>
        </div>

        <div className="flex justify-center mt-6 space-x-2">
          {reviews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full ${
                i === index ? "bg-gray-800" : "bg-gray-400"
              }`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
}