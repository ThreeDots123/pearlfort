"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MailIcon, MapPin, PhoneIcon } from "lucide-react";
import { useState, FormEvent } from "react";

export default function ContactUsInfo() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Create email body with all form data
    const emailBody = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.phone}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;

    // Encode subject
    const emailSubject = encodeURIComponent(
      formData.subject || "Contact Form Submission"
    );

    // Create mailto link
    const mailtoLink = `mailto:pearlforthospital@gmail.com?subject=${emailSubject}&body=${emailBody}`;

    // Open email client
    window.location.href = mailtoLink;

    // Reset form after a short delay
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="container-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-18">
      <h2 className="text-4xl font-heading font-semibold text-center mb-6 lg:mb-10 mx-auto">
        Don’t Hesitate to <span className="text-[#110EF8]">Reach out</span>
      </h2>

      <div className="flex flex-col-reverse lg:flex-row mt-20 justify-between items-start lg:items-center gap-10 max-w-[1100px] mx-auto">
        <div className="space-y-10 w-full lg:w-auto">
          <div className="flex items-start gap-2">
            <MailIcon className="size-8 bg-primary text-white rounded-full p-2 shrink-0" />
            <div className="flex flex-col gap-1">
              <h3 className="font-heading font-semibold">Email</h3>
              <p className="text-sm">pearlforthospital@gmail.com</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <MapPin className="size-8 bg-primary text-white rounded-full p-2 shrink-0" />
            <div className="flex flex-col gap-1">
              <h3 className="font-heading font-semibold">Address</h3>
              <p className="text-sm">
                No 13, Ezillo Street, Independence Layout, Enugu, Nigeria.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <PhoneIcon className="size-8 bg-primary text-white rounded-full p-2 shrink-0" />
            <div className="flex flex-col gap-1">
              <h3 className="font-body text-sm">
                <span className="font-semibold font-heading ">Call Us:</span> we
                are available 24/7
              </h3>
              <p className="text-sm">
                +234 811 193 2968
                <br />
                +234 815 405 0780
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4 max-w-xl w-full py-10 px-4 md:px-6 bg-[#EFF7FF] rounded-xl">
          <h2 className="text-2xl font-heading font-semibold">
            Send us a message
          </h2>

          <form onSubmit={handleSubmit} className="mt-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-2 gap-y-4">
              <Input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="bg-white rounded-lg border-none"
              />
              <Input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="bg-white rounded-lg border-none"
              />
              <Input
                type="tel"
                name="phone"
                placeholder="Phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="bg-white rounded-lg border-none"
              />
              <Input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="bg-white rounded-lg border-none"
              />
              <Textarea
                name="message"
                placeholder="Message"
                value={formData.message}
                onChange={handleChange}
                required
                className="col-span-1 sm:col-span-2 bg-white resize-none h-40 rounded-lg border-none"
              />
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-4 px-6 rounded-3xl cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Opening Email..." : "Submit"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
