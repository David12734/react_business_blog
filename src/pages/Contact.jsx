import { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { CircleLoader } from "react-spinners";

export default function Contact() {
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 600);
    return () => window.clearTimeout(timer);
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", subject: "", message: "" });
  };

  if (loading) {
    return (
      <div className="pt-16 min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="text-center">
          <CircleLoader color="#2563eb" loading={loading} size={58} />
          <p className="mt-4 text-sm font-medium text-gray-500">Loading contact page...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white py-16 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <Mail size={36} className="mx-auto mb-4 opacity-90" />
          <h1 className="text-4xl font-extrabold mb-3">Get in Touch</h1>
          <p className="text-blue-200">
            Have a question or want to collaborate? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-7">
          {/* Contact Info Card */}
          <div className="bg-white rounded-2xl shadow-sm p-6 h-fit">
            <h2 className="font-bold text-gray-900 mb-5">Contact Information</h2>
            <div className="space-y-5">
              <ContactItem
                icon={<Mail size={16} className="text-blue-500" />}
                bg="bg-blue-50"
                title="Email"
                lines={["hello@businessblog.com", "support@businessblog.com"]}
              />
              <ContactItem
                icon={<Phone size={16} className="text-green-500" />}
                bg="bg-green-50"
                title="Phone"
                lines={["+1 (555) 123-4567", "Mon-Fri 9am-6pm EST"]}
              />
              <ContactItem
                icon={<MapPin size={16} className="text-purple-500" />}
                bg="bg-purple-50"
                title="Office"
                lines={["123 Business Ave", "New York, NY 10001"]}
              />
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-2 bg-white rounded-2xl shadow-sm p-7">
            <h2 className="font-bold text-gray-900 text-lg mb-5">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Your Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-1 block">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    required
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Subject <span className="text-red-400">*</span>
                </label>
                <select
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-500"
                >
                  <option value="">Select a topic...</option>
                  <option value="general">General Inquiry</option>
                  <option value="collaboration">Collaboration</option>
                  <option value="advertising">Advertising</option>
                  <option value="press">Press & Media</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help you..."
                  required
                  rows={6}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-2 bg-blue-600 text-white font-semibold px-6 py-3 rounded-xl text-sm hover:bg-blue-700 transition-colors"
              >
                Send Message <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="px-6 pb-12">
        <div className="max-w-5xl mx-auto bg-blue-50 rounded-2xl h-56 flex flex-col items-center justify-center text-center">
          <MapPin size={32} className="text-blue-500 mb-2" />
          <p className="font-semibold text-gray-800">123 Business Ave, New York, NY</p>
          <p className="text-sm text-gray-500">Interactive map would be here</p>
        </div>
      </section>
    </div>
  );
}

function ContactItem({ icon, bg, title, lines }) {
  return (
    <div className="flex items-start gap-3">
      <div className={`${bg} p-2.5 rounded-xl`}>{icon}</div>
      <div>
        <p className="text-sm font-semibold text-gray-800 mb-0.5">{title}</p>
        {lines.map((line, i) => (
          <p key={i} className="text-xs text-gray-500">
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}
