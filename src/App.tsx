import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import "./App.css";
import InputValue from "./component/InputValue";
// import { TextareaWithLabel } from "./component/TextareaWithLabel"
// import { Buttons } from "./component/Buttons"

function App() {
  return (
    <>
      <Card className="w-full max-w-sm m-auto mt-6 overflow-hidden">
        <CardHeader>
          <CardTitle>Upgrade your Subscription</CardTitle>
          <CardDescription>
            You are currently on the free plan. Upgrade to the pro plan to get
            access to all features.
          </CardDescription>
        </CardHeader>
        <InputValue />
        {/* <TextareaWithLabel/> */}
        {/* <div className=" flex flex-row gap-4 max-w-70 ml-6">
      <Buttons label="Cancel"/>
      <Buttons label="Upgrade Plan"/>
      </div> */}
      </Card>
    </>
  );
}

export default App;
