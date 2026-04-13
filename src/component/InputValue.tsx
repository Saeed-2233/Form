import FormInput from "./FormInput";
import { Buttons } from "./Buttons";

import { useFormik } from "formik";
import * as Yup from "yup";
import FieldsCheck from "./FieldsCheck";
import { TextareaWithLabel } from "./TextareaWithLabel";

interface FormValues {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  cardnumber: string;
  expiraydate: string;
  terms: boolean;
  emailSend: boolean;
  notes: string;
}

const InputValue = () => {
  const { values, handleChange, errors, touched, handleSubmit, resetForm } =
    useFormik<FormValues>({
      initialValues: {
        firstname: "",
        lastname: "",
        email: "",
        password: "",
        cardnumber: "",
        expiraydate: "",
        terms: false,
        emailSend: false,
        notes: "",
      },
      validationSchema: Yup.object({
        firstname: Yup.string().required("First name required"),

        lastname: Yup.string().required("Last name required"),

        email: Yup.string().email("Invalid email").required("Email required"),

        password: Yup.string()
          .min(6, "Min 6 chars")
          .max(8, "Min 8 chars")
          .required("Password is required"),

        cardnumber: Yup.string().required("Card number is required"),

        expiraydate: Yup.string().required("Expiry date is required"),
        terms: Yup.boolean().oneOf(
          [true],
          "You must accept the terms and conditions"
        ),
      }),
      onSubmit: (values: FormValues) => {
        console.log("Data", values);
      },
    });
  return (
    <>
      <form className="max-w-60 ml-6" onSubmit={handleSubmit}>
        <FormInput
          label="First Name"
          type="name"
          name="firstname"
          placeholder="Max"
          value={values.firstname}
          onChange={handleChange}
          error={errors.firstname}
          touched={touched.firstname}
        />
        <FormInput
          label="Last Name"
          type="name"
          name="lastname"
          placeholder="Max Leiter"
          value={values.lastname}
          onChange={handleChange}
          error={errors.lastname}
          touched={touched.lastname}
        />
        <FormInput
          label="Email"
          type="email"
          name="email"
          placeholder="m@example.com"
          value={values.email}
          onChange={handleChange}
          error={errors.email}
          touched={touched.email}
        />
        <FormInput
          label="Password"
          type="password"
          name="password"
          placeholder=""
          value={values.password}
          onChange={handleChange}
          error={errors.password}
          touched={touched.password}
        />
        <div className="flex flex-row gap-2 max-w-70  ">
          <FormInput
            label="Card Number"
            type="cardnumber"
            name="cardnumber"
            placeholder="1234 1234 1234"
            value={values.cardnumber}
            onChange={handleChange}
            error={errors.cardnumber}
            touched={touched.cardnumber}
          />

          <FormInput
            label="Expiry Date"
            type="text"
            name="expiraydate"
            placeholder="DD/MM/YY"
            value={values.expiraydate}
            onChange={handleChange}
            error={errors.expiraydate}
            touched={touched.expiraydate}
          />
        </div>
        <div className="whitespace-nowrap pt-4">
          <FieldsCheck
            values={values}
            errors={errors}
            handleChange={handleChange}
          />
        </div>
        <div className="max-w-90">
          <TextareaWithLabel
            label="Notes"
            name="notes"
            value={values.notes}
            onChange={handleChange}
          />
        </div>
        <div className=" flex flex-row gap-4 max-w-70 mt-4">
          <Buttons label="Cancel" type="button" onClick={() => resetForm()} />
          <Buttons label="Submit" type="submit" />
        </div>
      </form>
    </>
  );
};

export default InputValue;
