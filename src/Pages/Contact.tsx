import { useFormik } from "formik";
import ContactValidation from "./ContactValidation";
import { toast } from "react-toastify";
import { useState, useRef, useEffect } from "react";
import ReCAPTCHA from "react-google-recaptcha";
import type { ReCAPTCHA as ReCAPTCHAType } from "react-google-recaptcha";
import { motion } from "framer-motion";

const Contact = () => {
  const [isClient, setisClient] = useState(false);
const siteKey = import.meta.env.VITE_SITE_KEY
  const [loading, setLoading] = useState(false);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const recaptchaRef = useRef<ReCAPTCHAType | null>(null);

  useEffect(() => {
    setisClient(true);
  },[]);

  if(!siteKey){
    console.log("Error in recaptcha");
    return null;
  }
  const handleChange = (value: string | null) => {
    setCaptcha(value);
  };

  interface ContactFormValues {
    firstName: string;
    lastName: string;
    email: string;
    contactNumber: string;
    message: string;
  }

  const initialValues: ContactFormValues = {
    firstName: "",
    lastName: "",
    email: "",
    message: "",
    contactNumber: "",
  };

  const formik = useFormik<ContactFormValues>({
    initialValues: initialValues,
    validationSchema: ContactValidation,
    onSubmit: async (values, { resetForm }) => {
      try {
        const emailbody = `
                    <p>You have received a new enquiry from the Chaqallas website, below are details:</p>
                    <hr />
                    <p>
                        <b>Name:</b> ${
                          values.firstName + "  " + values.lastName
                        }<br />
                        <b>Email:</b> ${values.email}<br />
                        <b>Mobile:</b> ${values.contactNumber}<br />
                        <b>Message:</b> ${values.message}
                    </p>
                `;

        const customerEmailBody = `
<p>Dear ${values.firstName + " " + values.lastName}</p>
<p>You have successfully submitted your contact details. We will get back to you soon.</p>
<p>Best regards,</p><br/>
<p>Chaqallas - Garam Chai, Naram Baatein</p>
`;

        const subject = "New Contact Request - Chaqallas";

        const customerSubject = "Contact Request Received - Chaqallas";

        const payload = {
          recipient: "rhythm52008@gmail.com",
          subject: subject,
          body: emailbody,
        };
        const payload2 = {
          recipient: `${values.email}`,
          subject: customerSubject,
          body: customerEmailBody,
        };
        if (!captcha) {
          toast.error("Please verify that you are not a robot", {
            autoClose: 2000,
          });
          return;
        }
        if (!values) {
          toast.error("Something went wrong");
          return;
        } else {
          setLoading(true);
          const response = await fetch(
            // import.meta.env.VITE_API_URL + "visitors/contact"
            // "https://api-obb.onebigbit.com/visitors/contact",
            import.meta.env.VITE_API_URL + "visitors/contact",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                // "x-api-key": import.meta.env.VITE_X_API_KEY,
                "x-api-key": import.meta.env.VITE_X_API_KEY,
              },
              body: JSON.stringify(payload),
            }
          );
          const response2 = await fetch(
            import.meta.env.VITE_API_URL + "visitors/contact",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                // "x-api-key": import.meta.env.VITE_X_API_KEY,
                "x-api-key": import.meta.env.VITE_X_API_KEY,
              },
              body: JSON.stringify(payload2),
            }
          );
          console.log(response2);
          if (response.ok) {
            setCaptcha(null);
            recaptchaRef.current?.reset();
            setLoading(false);
            toast.success("Details Submitted Successfully", {
              autoClose: 2000,
            });
            resetForm();
          }
        }
      } catch (error) {
        console.log(error);
        toast.error("Something went wromg");
      }
    },
  });

  return (
    <>
      <main id="main">
        <section className="section-mobile-app">
          <div className="apply-py contact_heading">
            <div className="container relative grid lg:static lg:items-center">
              <article className="col-span-12 mt-24 lg:col-span-10 lg:col-start-2 lg:mt-0 text-center">
                <h3 className="text-clip-reveal display-3 mr-auto text-red md:mr-[initial] md:w-[initial]">
                  Say Hello
                  <br />
                  <span className="text-outline-red text-transparent display-3">
                    Don't Be Shy
                  </span>
                </h3>
              </article>
            </div>
          </div>
        </section>
        <section className="section-mobile-app relative">
          <div
            className="absolute left-0 top-0 m-4 md:m-6 fac_bottle fab_1"
            style={{
              width: "18%",
              transform: "rotate(3deg)",
              left: "-90px",
              top: "-100px",
            }}
          >
            <picture className="img-wrapper">
              <img
                decoding="async"
                loading="lazy"
                height={240}
                width={245}
                alt=""
                src="tea1.png"
                className="w-full !h-full object-cover"
              />
            </picture>
          </div>
          <div
            className="apply-py gabru_bg"
            style={{ backgroundImage: "url(images/gabru_back.png)" }}
          >
            <div className="container relative grid lg:static lg:items-center">
              <article className="col-span-12 mt-24 lg:col-span-5 lg:col-start-2 lg:mt-0">
                <h3 className="display-4 mr-auto text-red md:mr-[initial] md:w-[initial]">
                  IT’S ABOUT
                  <span className="text-outline-red text-transparent">
                    {" "}
                    <br />
                    Making Friends on Both Sides of the Table.
                  </span>
                </h3>
                <div className="grid">
                  <div className="col-span-12 xl:col-span-12">
                    <p className="mt-6 text-red h4">
                      <a href="mailto:connect@cafechaqallas.com">
                        connect@cafechaqallas.com
                      </a>
                      {/*· <a href="tel:+919699999985">+91 96999 99985</a>*/}
                    </p>
                  </div>
                </div>
              </article>
              <div className="col-span-12 mt-24 lg:col-span-5 lg:col-start-6 lg:mt-0">
                <h3 className="display-5 mr-auto text-red md:mr-[initial] md:w-[initial] mb-4">
                  REACH US
                </h3>
                <form
                  onSubmit={formik.handleSubmit}
                  method="post"
                  id="ContactForm"
                >
                  <div className="form-row">
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control w-full"
                        placeholder="First Name *"
                        id="firstName"
                        name="firstName"
                        value={formik.values.firstName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.firstName && formik.errors.firstName && (
                        <small className="error_message">
                          {formik.errors.firstName}
                        </small>
                      )}
                    </div>
                    <div className="form-group">
                      <input
                        type="text"
                        className="form-control w-full"
                        placeholder="Last Name *"
                        id="lastName"
                        name="lastName"
                        value={formik.values.lastName}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.lastName && formik.errors.lastName && (
                        <small className="error_message">
                          {formik.errors.lastName}
                        </small>
                      )}
                    </div>
                    <div className="form-group">
                      <input
                        type="email"
                        className="form-control w-full"
                        placeholder="Email ID *"
                        id="email"
                        name="email"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.email && formik.errors.email && (
                        <small className="error_message">
                          {formik.errors.email}
                        </small>
                      )}
                    </div>
                    <div className="form-group">
                      <input
                        type="tel"
                        className="form-control w-full"
                        placeholder="Contact Number *"
                        id="contactNumber"
                        name="contactNumber"
                        value={formik.values.contactNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, ""); // only digits will be entered
                          if (value.length <= 10) {
                            formik.setFieldValue("contactNumber", value);
                          }
                        }}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.contactNumber &&
                        formik.errors.contactNumber && (
                          <small className="error_message">
                            {formik.errors.contactNumber}
                          </small>
                        )}
                    </div>
                    <div className="form-group">
                      <textarea
                        cols={50}
                        rows={4}
                        className="form-control w-full"
                        placeholder="Message*"
                        id="message"
                        name="message"
                        value={formik.values.message}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                      />
                      {formik.touched.message && formik.errors.message && (
                        <small className="error_message">
                          {formik.errors.message}
                        </small>
                      )}
                    </div>
                  </div>
                  <div className="submit_container">
                    <div>
                      {isClient && (
                        <ReCAPTCHA
                          ref={recaptchaRef}
                          className="captcha"
                          sitekey={siteKey}
                          onChange={handleChange}
                        />
                      )}
                    </div>

                    <button
                      type="submit"
                      className="submit_btn btn btn-light  form_submit_btn"
                    >
                      {loading ? "Submitting..." : "Submit"}
                    </button>
                  </div>

                  <div className="response-output" aria-hidden="true" />
                </form>
              </div>
            </div>
          </div>
          <div
            className="absolute right-0 bottom-0 m-4 md:m-6 fac_bottle fab_2"
            style={{
              width: "18%",
              transform: "rotate(316deg)",
              right: "-60px",
              bottom: "-310px",
            }}
          >
            <picture
              //   whileHover={{ scale: 1.2 }}
              // whileTap={{ scale: 0.8 }}
              className="img-wrapper"
            >
              <img
                decoding="async"
                loading="lazy"
                height={240}
                width={245}
                alt=""
                src="tea3.png"
                className="w-full !h-full object-cover"
              />
            </picture>
          </div>
        </section>
        <section className="block-red-record overflow-hidden relative">
          <div className="container grid relative z-10 mt-48 mb-8 lg:my-20">
            <div className="col-span-12 text-red lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3">
              <h2
                className="text-clip-reveal display-4 text-center text-red"
                style={{ color: "#16515E" }}
              >
                WE STARTED IN 2017 TO REVOLUTIONISE
                <br />
                THE TEA INDUSTRY
              </h2>
              <div className="grid">
                <div className="col-span-12 md:col-span-10 md:col-start-2 xl:col-span-8 xl:col-start-3">
                  <div className="h5 mt-4 text-center text-red md:mt-8 xl:mt-12">
                    <p>AS SEEN ON</p>
                  </div>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap justify-center align-item-center gap-x-8 gap-y-2">
                <a
                  className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4"
                  href="#"
                  title=""
                  target="_blank"
                >
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                  >
                    <img
                      className="m-auto table w-full object-center"
                      style={{ width: "100%" }}
                      src="images/Aj-Tak.png"
                      alt=""
                    />
                  </motion.div>
                </a>
                <a
                  className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4"
                  href="#"
                  title=""
                  target="_blank"
                >
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                  >
                    <img
                      className="m-auto table w-full object-center"
                      style={{ width: "100%" }}
                      src="images/Shark-Tank.png"
                      alt=""
                    />
                  </motion.div>
                </a>
                <a
                  className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4"
                  href="#"
                  title=""
                  target="_blank"
                >
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                  >
                    <img
                      className="m-auto table w-full object-center"
                      style={{ width: "100%" }}
                      src="images/Indian-Epress.png"
                      alt=""
                    />
                  </motion.div>
                </a>
                <a
                  className="w-[28vw] rounded-lg bg-white py-3 px-2 sm:w-32 md:py-4"
                  href="#"
                  title=""
                  target="_blank"
                >
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.8 }}
                  >
                    <img
                      className="m-auto table w-full object-center"
                      style={{ width: "100%" }}
                      src="images/Your-Story.png"
                      alt=""
                    />
                  </motion.div>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="section-mobile-app relative">
          <div
            className="absolute left-0 top-0 m-4 md:m-6 fac_bottle fab_3"
            style={{
              width: "18%",
              transform: "rotate(3deg)",
              left: "-60px",
              top: "-300px",
            }}
          >
            <picture className="img-wrapper">
              <img
                decoding="async"
                loading="lazy"
                height={240}
                width={245}
                alt=""
                src="tea4.png"
                className="w-full !h-full object-cover"
              />
            </picture>
          </div>
          <div className="apply-py" style={{ backgroundColor: "#FBC21E" }}>
            <div className="container relative  contact_fresh lg:static lg:items-center">
              <div className="contact_fresh1 col-span-12 justify-self-left lg:relative lg:col-span-3 lg:col-start-2 lg:self-auto">
                <h4 className="text-clip-reveal display-4 mr-auto text-red md:mr-[initial] md:w-[initial]">
                  We Make It Fresh.
                </h4>
                <h3 className="text-clip-reveal display-2 mr-auto text-red md:mr-[initial] md:w-[initial]">
                  Always.
                </h3>
              </div>
              <article className="contact_fresh2 col-span-12 mt-10 lg:col-span-7 lg:col-start-5 lg:mt-1">
                <div className="grid">
                  <div className="col-span-12 xl:col-span-12">
                    <p className="mt-6 text-red">
                      At Chaqallas, every cup, every shawarma, every bite is
                      crafted fresh — right when you order it. No shortcuts. No
                      reheats. No compromises. Just honest flavours, real
                      ingredients, and that warm, homely touch you can taste in
                      every sip.
                    </p>
                    <p className="mt-6 text-red">
                      Because freshness isn’t a claim for us — it’s a promise.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Contact;
