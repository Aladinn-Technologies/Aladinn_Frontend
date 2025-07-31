import missionImage from "../assets/modern_home.jpg"; // Replace with your actual image path
import teamMemberImage from "../assets/fashion.jpg";
import expertiseImage from "../assets/photo_shoot.jpg";
import {
  FaLightbulb,
  FaHandshake,
  FaUsers,
  FaChartLine,
  FaShieldAlt,
  FaGlobeAfrica,
} from "react-icons/fa";
import Footer from "./Footer";

// {company values content}
const coreValues = [
  {
    icon: <FaLightbulb className="text-3xl text-white" />,
    title: "Innovation",
    description:
      "We embrace creativity and forward-thinking to deliver cutting-edge technology solutions.",
  },
  {
    icon: <FaHandshake className="text-3xl text-white" />,
    title: "Integrity",
    description:
      "We operate with honesty, transparency, and a strong moral foundation in all we do.",
  },
  {
    icon: <FaUsers className="text-3xl text-white" />,
    title: "Collaboration",
    description:
      "We believe in the power of teamwork to achieve shared goals and drive impact.",
  },
  {
    icon: <FaChartLine className="text-3xl text-white" />,
    title: "Growth",
    description:
      "We strive for personal and professional development while helping our communities thrive.",
  },
  {
    icon: <FaShieldAlt className="text-3xl text-white" />,
    title: "Trust",
    description:
      "We build strong, lasting relationships based on dependability and accountability.",
  },
  {
    icon: <FaGlobeAfrica className="text-3xl text-white" />,
    title: "Impact",
    description:
      "We are dedicated to making a measurable difference in Africa’s digital transformation journey.",
  },
];

// {team member content}
const teamMembers = [
  {
    name: "Alice Johnson",
    role: "CEO",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Michael Smith",
    role: "Head of Marketing",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Sandra Lee",
    role: "CTO",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "James Brown",
    role: "Lead Software Engineer",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Grace Kim",
    role: "Product Manager",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Daniel Osei",
    role: "UI/UX Designer",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Fatima Diallo",
    role: "Data Scientist",
    image: "https://via.placeholder.com/150",
  },
  {
    name: "Kwame Nkrumah",
    role: "DevOps Engineer",
    image: "https://via.placeholder.com/150",
  },
];

const MissionVisionSection = () => {
  return (
    <div>
      <section className="px-6 py-16 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <h2 className="text-3xl text-blue-600 md:text-4xl font-bold text-center underline mb-12">
            Our Mission and Vision
          </h2>

          {/* Content Layout */}
          <div className="flex flex-col md:flex-row items-center gap-10">
            {/* Image */}
            <div className="md:w-1/2">
              <img
                src={missionImage}
                alt="Mission and Vision"
                className="w-lg h-100 rounded-lg shadow-lg"
              />
            </div>

            {/* Text Content */}
            <div className="md:w-1/2  space-y-8">
              {/* Mission */}
              <div>
                <h3 className="text-2xl font-semibold text-blue-600 mb-2">
                  Our Mission
                </h3>
                <p className="text-blue-600">
                  To empower communities through cutting-edge technology,
                  fostering growth and innovation across the African continent.
                </p>
              </div>

              {/* Vision */}
              <div>
                <h3 className="text-2xl font-semibold text-blue-600 mb-2">
                  Our Vision
                </h3>
                <p className="text-blue-600">
                  To become a leading force in digital transformation, creating
                  sustainable solutions for a better tomorrow.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div></div>

        <section className="px-6 py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            {/* Heading */}
            <h2 className="text-3xl md:text-4xl text-blue-600 font-bold text-center mb-12">
              Our Core Values
            </h2>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 text-white sm:grid-cols-2 md:grid-cols-3 gap-8">
              {coreValues.map((value, index) => (
                <div
                  key={index}
                  className="bg-blue-700 p-6 rounded-3xl shadow hover:shadow-lg transition"
                >
                  <div className="mb-4">{value.icon}</div>
                  <h4 className="text-xl font-semibold mb-2">{value.title}</h4>
                  <p className="text-white">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 bg-white">
          <div className="max-w-7xl mx-auto">
            {/* Section Heading */}
            <h2 className="text-3xl md:text-4xl text-blue-600 font-bold text-center mb-12">
              Our Leadership and Expert Team
            </h2>

            {/* Grid of Team Members */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg text-center   transition"
                >
                  <img
                    src={teamMemberImage}
                    alt={member.name}
                    className="w-24 h-24 mx-auto rounded-full object-cover mb-4"
                  />
                  <h5 className="text-xl font-semibold text-blue-800">
                    {member.name}
                  </h5>
                  <p className="text-blue-600  mt-1">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 bg-white">
  <div className="max-w-7xl mx-auto">
    {/* Main Section Heading */}
    <h2 className="text-3xl md:text-4xl font-bold text-blue-800 text-center mb-12">
      Why Choose Us
    </h2>

    {/* Content: Text Left, Image Right */}
    <div className="flex flex-col md:flex-row items-start justify-start gap-10">
      {/* Left Content */}
      <div className="md:w-1/2 flex flex-col items-start">
        <h4 className="text-xl font-semibold mb-4 text-blue-800">
          Our Expertise
        </h4>
        <p className="text-blue-800 max-w-xl">
          With decades of combined experience, our team is dedicated to
          delivering innovative solutions.
        </p>
      </div>

      {/* Right Image */}
      <div className="md:w-1/2">
        <img
          src={expertiseImage}
          alt="Our Expertise"
          className="w-100 h-90 shadow-md"
        />
      </div>
    </div>
  </div>
</section>

      </section>

      <Footer />
    </div>
  );
};

export default MissionVisionSection;
