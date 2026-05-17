import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const loginUser = async () => {
    try {
      const response = await fetch(
        "https://ai-mentor-backend-luax.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (data.token) {
  localStorage.setItem("token", data.token);

  localStorage.setItem("email", formData.email);

  alert("Login successful");

  navigate("/");
} else {
  alert(data.message || "Login failed");
}
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ color: "white" }}>Login</h1>

        <input
          type="email"
          placeholder="Email"
          name="email"
          onChange={handleChange}
          style={styles.input}
        />

        <input
          type="password"
          placeholder="Password"
          name="password"
          onChange={handleChange}
          style={styles.input}
        />

        <button onClick={loginUser} style={styles.button}>
          Login
        </button>
        <p style={{ color: "white", textAlign: "center" }}>
  Don't have an account?{" "}
  <span
    onClick={() => navigate("/register")}
    style={{ color: "#3b82f6", cursor: "pointer" }}
  >
    Register
  </span>
</p>
<p
  onClick={() => navigate("/forgot-password")}
  style={{
    color: "#3b82f6",
    cursor: "pointer",
    textAlign: "center",
  }}
>
  Forgot Password?
</p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#020617",
  },

  card: {
    backgroundColor: "#0f172a",
    padding: "40px",
    borderRadius: "12px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
    width: "350px",
  },

  input: {
  padding: "14px",
  borderRadius: "10px",
  border: "none",
  outline: "none",
  color: "white",
  backgroundColor: "#1e293b",
},

  button: {
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#2563eb",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default Login;