import { useState } from "react";
import TextField from "@mui/material/TextField";
import { useCommonData } from "../../components/Sample";
const WelcomePage = () => {
  const { userData, countNumber, number } = useCommonData();
  const [length, setLength] = useState(0);
  
  
  return (
    <>
      <h5 className="text-primary">Name: {userData.name}</h5>
      <button className="btn btn-primary">Sample lang ito</button>
      <h5>Username: {userData.userName}</h5>
      <h5>Role: {userData.role}</h5>
      <h5>Email: {userData.email}</h5>
      <button onClick={countNumber}>Click me count: {number}</button>
      <TextField
        className="text-danger"z
        onChange={(e) => {
          setLength(e.target.value.length);
        }}
        id="outlined-basic"
        label="Outlined"
        variant="outlined"
      />
      <h5 className={`${length > 3 ? "text-danger" : "text-primary"}`}>
        Text Length: {length}
      </h5>
    </>
  );
};
export default WelcomePage;
