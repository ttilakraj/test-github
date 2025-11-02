import React, { useRef } from "react";

const MyForm = () => {
  const formRef = useRef(null);
  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(formRef.current);
    const data = {};
    for (let [key, value] of formData.entries()) {
      data[key] = value;
    }
    const jsonBody = JSON.stringify(data);
    console.log("JSON body", jsonBody);
    try {
      const response = await fetch("api/submit-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: jsonBody,
      });
      if (!response.ok) {
        throw new Error(`http error! status:${response.status}`)
      }
      const result = await response.json();
      console.log("success", result);
    } catch (error) {
      console.log("Error in submitting form", error);
    }
  };
  return (
    <div>
      <form ref={formRef} onSubmit={handleSubmit}>
        <label>Name:</label>
        <input name="name" />
        <label>Email:</label>
        <input name="email" />
        <label>Phone:</label>
        <input name="phone" />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default MyForm;
