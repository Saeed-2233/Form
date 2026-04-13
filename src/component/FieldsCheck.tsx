// import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label";
import type { FormikErrors, FormikHandlers } from "formik";

interface FieldsCheckProps {
  values: Pick<FormValues, "terms" | "emailSend">;
  errors: FormikErrors<FormValues>;
  handleChange: FormikHandlers["handleChange"];
}

const FieldsCheck = ({ values, errors, handleChange }: FieldsCheckProps) => {
  return (
    <div className="flex flex-col gap-6 ml-1">
      <div className="flex gap-2 mt-6 ">
        <input
          type="checkbox"
          name="terms"
          checked={values.terms}
          onChange={handleChange}
          className=""
        />
        <Label htmlFor="terms" className="flex">
          Accept terms and conditions
        </Label>
      </div>
      <p className="text-red-400 text-sm ">{errors.terms && errors.terms}</p>

      <div className="flex gap-2 ">
        <input
          type="checkbox"
          name="emailSend"
          checked={values.emailSend}
          onChange={handleChange}
        />
        <Label htmlFor="emailSend">Allow us to send you emails</Label>
      </div>
      <p className="text-red-400 text-sm">{errors.terms && errors.terms}</p>
    </div>
  );
};

export default FieldsCheck;

// export const getUserData = async () => {
//    const response = await fetch("http//www.ddc/"{
//     method: "GET",
//     })
//     return await response.json();
// }
// useEffect(() => {
//     getUserData().then((post) => console.log(post))
// }, [])

// const API = "http://www.ffds.fds/"

// const getMovieData = async = () {
//     try {
//         const response = await axios.get(API)

//     } catch (error) {
//         console.log(error)
//     }
// }
// useEffect(() =>{
//     getMovieData();
// },[])

// const API = "http://ww.google.com/"

// const getMovieData = async() => {
//     try {
//         const res = await Axis3DIcon.get(API)
//         setData(res.data)
//     } catch (error) {
//         console.log(error)
//     }
// }

// useEffect(() => {
//     getMovieData();
// }, [])
