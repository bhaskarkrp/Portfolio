import React, { useState } from "react";
import { Snackbar, IconButton, SnackbarContent } from "@material-ui/core";
import CloseIcon from "@material-ui/icons/Close";
import isEmail from "validator/lib/isEmail";
import { FaTwitter, FaLinkedinIn, FaGithub, FaInstagram } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { AiOutlineSend, AiOutlineCheckCircle } from "react-icons/ai";
import { FiPhone, FiAtSign } from "react-icons/fi";
import { HiOutlineLocationMarker } from "react-icons/hi";

import { socialsData } from "../../data/socialsData";
import { contactsData } from "../../data/contactsData";
import "./Contacts.css";
import BlurText from "../Common/BlurText";
import { Fade } from "react-reveal";

// Web3Forms public access key (safe to ship in client code)
const WEB3FORMS_ACCESS_KEY = "59d7fc26-c20a-461c-af3e-dfb89d22fde5";

const socials = [
  { href: socialsData.linkedIn, icon: FaLinkedinIn, label: "LinkedIn" },
  { href: socialsData.github, icon: FaGithub, label: "GitHub" },
  { href: socialsData.twitter, icon: FaTwitter, label: "Twitter" },
  { href: socialsData.leetcode, icon: SiLeetcode, label: "LeetCode" },
  { href: socialsData.instagram, icon: FaInstagram, label: "Instagram" },
].filter((s) => s.href);

function Contacts() {
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errMsg, setErrMsg] = useState("");

  const handleClose = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  const handleContactForm = (e) => {
    e.preventDefault();
    if (loading) return;

    if (name && email && message) {
      if (isEmail(email)) {
        const payload = {
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New message from ${name} via Portfolio`,
          from_name: "Portfolio Contact Form",
          name,
          email,
          replyto: email,
          message,
        };

        setLoading(true);
        setSuccess(false);

        // FormData keeps this a "simple" CORS request (no preflight)
        const formData = new FormData();
        Object.entries(payload).forEach(([key, value]) =>
          formData.append(key, value)
        );

        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        })
          .then(async (res) => {
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success) {
              throw new Error(data.message || `HTTP ${res.status}`);
            }
            setSuccess(true);
            setErrMsg("");

            setName("");
            setEmail("");
            setMessage("");
            setOpen(false);
          })
          .catch((err) => {
            console.error("Contact form send failed:", err.message);
            setErrMsg("Couldn't send your message. Please try again.");
            setOpen(true);
          })
          .finally(() => setLoading(false));
      } else {
        setErrMsg("Invalid email");
        setOpen(true);
      }
    } else {
      setErrMsg("Enter all the fields");
      setOpen(true);
    }
  };

  return (
    <section className="contacts section" id="contacts">
      <div className="section-container">
        <div className="section-header">
          <span className="section-eyebrow">Get in touch</span>
          <BlurText
            text={"Let's work together"}
            delay={120}
            animateBy="words"
            direction="top"
            className="blurry-name"
          />
          <p className="section-lead">
            Have a project in mind, a role to discuss, or just want to say hi?
            My inbox is always open.
          </p>
        </div>

        <Fade bottom distance="20px">
          <div className="contacts-body">
            <form className="contacts-form card" onSubmit={handleContactForm}>
              <div className="form-row">
                <div className="input-container">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    placeholder="John Doe"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    type="text"
                    name="Name"
                    className="form-input"
                  />
                </div>
                <div className="input-container">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    placeholder="john@doe.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    name="Email"
                    className="form-input"
                  />
                </div>
              </div>
              <div className="input-container">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  placeholder="Tell me a bit about what you have in mind…"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  name="Message"
                  className="form-input form-message"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={loading}
                aria-busy={loading}
              >
                {loading ? (
                  <>
                    <span className="btn-spinner" aria-hidden="true" />
                    Sending…
                  </>
                ) : success ? (
                  <>
                    Message sent <AiOutlineCheckCircle />
                  </>
                ) : (
                  <>
                    Send message <AiOutlineSend />
                  </>
                )}
              </button>
            </form>

            <div className="contacts-details">
              <a
                href={`mailto:${contactsData.email}`}
                className="personal-details card"
              >
                <span className="details-icon">
                  <FiAtSign />
                </span>
                <span>
                  <small>Email</small>
                  <p>{contactsData.email}</p>
                </span>
              </a>
              <a
                href={`tel:${contactsData.phone}`}
                className="personal-details card"
              >
                <span className="details-icon">
                  <FiPhone />
                </span>
                <span>
                  <small>Phone</small>
                  <p>{contactsData.phone}</p>
                </span>
              </a>
              <div className="personal-details card">
                <span className="details-icon">
                  <HiOutlineLocationMarker />
                </span>
                <span>
                  <small>Location</small>
                  <p>{contactsData.address}</p>
                </span>
              </div>

              <div className="socialmedia-icons">
                {socials.map(({ href, icon: Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="social-icon"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Fade>

        <Snackbar
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          open={open}
          autoHideDuration={4000}
          onClose={handleClose}
        >
          <SnackbarContent
            className="contacts-snackbar"
            action={
              <IconButton
                size="small"
                aria-label="close"
                color="inherit"
                onClick={handleClose}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            }
            message={errMsg}
          />
        </Snackbar>
      </div>
    </section>
  );
}

export default Contacts;
