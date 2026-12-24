import { useState } from "react";

function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [status, setStatus] = useState("");
    const [statusType, setStatusType] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prevForm) => ({
            ...prevForm,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setStatus("");
        setStatusType("");

        try {
            const response = await fetch(
                "http://localhost:5000/api/contact",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(form)
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to send message."
                );
            }

            setStatus("Message sent successfully! Thank you.");
            setStatusType("success");

            setForm({
                name: "",
                email: "",
                subject: "",
                message: ""
            });
        } catch (error) {
            setStatus(
                error.message || "Something went wrong. Please try again."
            );
            setStatusType("error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-page">
            <div className="contact-container">
                <h1>
                    Contact <span>Us</span>
                </h1>

                <p className="contact-description">
                    Have a question, suggestion, or feedback?
                    We'd love to hear from you.
                </p>

                <form onSubmit={handleSubmit} className="contact-form">
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="message"
                        placeholder="Your Message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={6}
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Sending..." : "Send Message"}
                    </button>

                    {status && (
                        <p className={`contact-status ${statusType}`}>
                            {status}
                        </p>
                    )}
                </form>

                <div className="contact-email">
                    <p>Or email us directly</p>

                    <a href="mailto:ranameet165@gmail.com">
                        ranameet165@gmail.com
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Contact;
