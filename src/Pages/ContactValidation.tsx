import * as Yup from "yup"
import "yup-phone-lite";


const ContactValidation = Yup.object({

firstName:Yup.string().min(3,"First name should be atleast 3 characters").required("First name is required"),
lastName:Yup.string().min(3,"Last name should be atleast 3 characters").required("Last name is required"),
email:Yup.string().email("Please enter a valid email address").required("Email is required"),
message:Yup.string().min(10,"Message should be atleast 10 characters").max(300,"Message should not be more than 300 characters").required("Message is required"),
contactNumber:Yup.string().matches(/^[0-9]{10}$/, "Phone number must be ten digits").required("Phone number is required")


})


export default ContactValidation;