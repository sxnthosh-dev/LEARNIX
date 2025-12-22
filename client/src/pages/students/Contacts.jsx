import contactImg from "../../assets/contact.jpg";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#F5F3FF] px-6 py-14"
    >
      {/* HEADER */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-purple-700 mb-3">
          Get in Touch
        </h1>
        <p className="text-slate-600 text-sm md:text-base">
          Have questions about courses, enrollment, or support?
          Our team is here to help you every step of the way.
        </p>
      </div>

      {/* CONTENT */}
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 items-stretch">

        {/* LEFT – CONTACT INFO */}
        <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col">
          <img
            src={contactImg}
            alt="E-LearnHub Contact"
            className="w-full max-w-[260px] mx-auto mb-6 rounded-xl shadow ring-1 ring-purple-200"
          />

          <div className="border-t border-purple-100 pt-6 space-y-5">
            <InfoItem
              icon={<FaMapMarkerAlt />}
              title="Address"
              text="E-LearnHub Learning Center, Chennai"
            />
            <InfoItem
              icon={<FaEnvelope />}
              title="Support Email"
              text="support@elearnhub.com"
            />
            <InfoItem
              icon={<FaPhoneAlt />}
              title="Contact Number"
              text="+91 98765 43210"
            />
          </div>
        </div>

        {/* RIGHT – CONTACT FORM */}
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="text-2xl font-bold text-purple-700 mb-6">
            Contact Form
          </h2>

          <form className="space-y-4">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full border rounded-lg px-4 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="you@example.com"
                className="w-full border rounded-lg px-4 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+91 XXXXX XXXXX"
                className="w-full border rounded-lg px-4 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Inquiry Type */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Inquiry Type
              </label>
              <select
                required
                className="w-full border rounded-lg px-4 py-2 text-sm
                text-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select an option</option>
                <option>Course Information</option>
                <option>Enrollment Support</option>
                <option>Technical Support</option>
                <option>General Inquiry</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Message
              </label>
              <textarea
                rows="4"
                required
                placeholder="Write your message here..."
                className="w-full border rounded-lg px-4 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full mt-3 bg-gradient-to-r from-purple-600 to-indigo-600
              text-white py-3 rounded-lg text-sm font-semibold shadow
              hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}

/* INFO ITEM COMPONENT */
function InfoItem({ icon, title, text }) {
  return (
    <div className="flex items-start gap-3">
      <span className="text-purple-600 text-lg mt-1">{icon}</span>
      <p className="text-slate-800 text-sm leading-relaxed">
        <strong>{title}</strong><br />
        {text}
      </p>
    </div>
  );
}
