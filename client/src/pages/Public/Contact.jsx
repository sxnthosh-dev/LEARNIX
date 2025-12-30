import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submitForm = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      return alert("All fields are required");
    }
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      alert("Message sent successfully!");
      setForm({ name: "", email: "", message: "" });
      setLoading(false);
    }, 1500);
  };

  return (
    <section className="pt-28 pb-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-extrabold text-center text-indigo-700 mb-10">
          Contact Us
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Get in Touch
            </h2>
            <form onSubmit={submitForm} className="space-y-4">
              <input
                name="name"
                placeholder="Your Name"
                className="w-full border p-3 rounded-lg"
                onChange={handleChange}
                value={form.name}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="w-full border p-3 rounded-lg"
                onChange={handleChange}
                value={form.email}
                required
              />
              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                className="w-full border p-3 rounded-lg"
                onChange={handleChange}
                value={form.message}
                required
              ></textarea>
              <button
                disabled={loading}
                className={`w-full py-3 text-white rounded-lg ${
                  loading
                    ? "bg-gray-400"
                    : "bg-indigo-600 hover:bg-indigo-700"
                }`}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Our Location
            </h2>
            <div className="h-96 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613147688!3d-6.194741995514795!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3b2c4e3e20d5c899!2sNational%20Monument!5e0!3m2!1sen!2sid!4v1621839294292!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
