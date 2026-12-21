import { useState } from "react";

const DEPARTMENT_POSITIONS = {
  Accounting: ["Accountant", "Financial Analyst", "Auditor"],
  Engineering: ["Frontend Developer", "Backend Developer", "QA Engineer"],
  HR: ["HR Coordinator", "Recruiter", "HR Manager"],
  Marketing: ["Content Specialist", "SEO Analyst", "Marketing Manager"],
};

const HOBBY_OPTIONS = [
  { label: "Music", value: "music" },
  { label: "Movies", value: "movie" },
  { label: "Plastic Model", value: "plastic model" },
];

const INITIAL_FORM = {
  username: "",
  firstname: "",
  lastname: "",
  gender: "male",
  hobbies: [],
  department: "Accounting",
  jobPosition: DEPARTMENT_POSITIONS.Accounting[0],
};

export default function UserRegistration() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedData, setSubmittedData] = useState(null);

  const availablePositions = DEPARTMENT_POSITIONS[formData.department] || [];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDepartmentChange = (e) => {
    const department = e.target.value;
    const positions = DEPARTMENT_POSITIONS[department] || [];
    setFormData((prev) => ({
      ...prev,
      department,
      jobPosition: positions[0] || "",
    }));
  };

  const handleHobbyChange = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => {
      const updatedHobbies = checked
        ? [...prev.hobbies, value]
        : prev.hobbies.filter((hobby) => hobby !== value);
      return { ...prev, hobbies: updatedHobbies };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setSubmittedData(null);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h2>User Registration</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ display: "inline-block", width: "120px" }}>Username</label>
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="johndoe"
          />
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ display: "inline-block", width: "120px" }}>Firstname</label>
          <input
            type="text"
            name="firstname"
            value={formData.firstname}
            onChange={handleChange}
            placeholder="John"
          />
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ display: "inline-block", width: "120px" }}>Lastname</label>
          <input
            type="text"
            name="lastname"
            value={formData.lastname}
            onChange={handleChange}
            placeholder="Doe"
          />
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ display: "inline-block", width: "120px" }}>Gender</label>
          {["male", "female", "others"].map((option) => (
            <label key={option} style={{ marginRight: "1rem", textTransform: "capitalize" }}>
              <input
                type="radio"
                name="gender"
                value={option}
                checked={formData.gender === option}
                onChange={handleChange}
              />{" "}
              {option}
            </label>
          ))}
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ display: "inline-block", width: "120px" }}>Hobbies</label>
          {HOBBY_OPTIONS.map((hobby) => (
            <label key={hobby.value} style={{ marginRight: "1rem" }}>
              <input
                type="checkbox"
                value={hobby.value}
                checked={formData.hobbies.includes(hobby.value)}
                onChange={handleHobbyChange}
              />{" "}
              {hobby.label}
            </label>
          ))}
        </div>

        <div style={{ marginBottom: "0.75rem" }}>
          <label style={{ display: "inline-block", width: "120px" }}>Department</label>
          <select
            name="department"
            value={formData.department}
            onChange={handleDepartmentChange}
          >
            {Object.keys(DEPARTMENT_POSITIONS).map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={{ display: "inline-block", width: "120px" }}>Job Position</label>
          <select
            name="jobPosition"
            value={formData.jobPosition}
            onChange={handleChange}
          >
            {availablePositions.map((pos) => (
              <option key={pos} value={pos}>
                {pos}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
          <button
            type="submit"
            style={{
              backgroundColor: "#1d4ed8",
              color: "#fff",
              border: "none",
              padding: "0.4rem 0.9rem",
            }}
          >
            Submit
          </button>
        </div>
      </form>

      {submittedData && (
        <table style={{ marginTop: "2rem", width: "100%", borderCollapse: "collapse" }}>
          <tbody>
            <tr>
              <td style={{ padding: "0.35rem", color: "#666", width: "140px" }}>Username</td>
              <td style={{ padding: "0.35rem" }}>{submittedData.username}</td>
            </tr>
            <tr>
              <td style={{ padding: "0.35rem", color: "#666" }}>Firstname</td>
              <td style={{ padding: "0.35rem" }}>{submittedData.firstname}</td>
            </tr>
            <tr>
              <td style={{ padding: "0.35rem", color: "#666" }}>Lastname</td>
              <td style={{ padding: "0.35rem" }}>{submittedData.lastname}</td>
            </tr>
            <tr>
              <td style={{ padding: "0.35rem", color: "#666" }}>Hobbies</td>
              <td style={{ padding: "0.35rem" }}>{submittedData.hobbies.join(",")}</td>
            </tr>
            <tr>
              <td style={{ padding: "0.35rem", color: "#666" }}>Gender</td>
              <td style={{ padding: "0.35rem" }}>{submittedData.gender}</td>
            </tr>
            <tr>
              <td style={{ padding: "0.35rem", color: "#666" }}>Job</td>
              <td style={{ padding: "0.35rem" }}>{submittedData.jobPosition.toLowerCase()}</td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}
