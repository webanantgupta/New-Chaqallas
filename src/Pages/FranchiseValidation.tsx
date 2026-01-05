import * as Yup from "yup"




const FranchiseValidation = Yup.object({
firstName:Yup.string().min(3,"First name should be atleast 3 characters").required("First name is required"),
lastName:Yup.string().min(3,"Last name should be atleast 3 characters").required("Last name is required"),
email:Yup.string().email("Please enter a valid email address").required("Email is required"),
contactNumber:Yup.string().matches(/^[0-9]{10}$/,"Phone number must be ten digits").required("Phone number is required"),
city:Yup.string().min(3,"City name should be atleast 3 characters").required("City name is required"),
investmentCapacity:Yup.string().min(4,"Please enter your investment capacity in digits").required("Investment is required")
})


export default FranchiseValidation;

