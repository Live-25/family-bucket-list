import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signupUser } from "../services/authService";
import { createUserProfile } from "../services/userService";
import { initializeBucketLists } from "../services/bucketListService";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");
  const [error, setError] = useState("");
  const [name, setName] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const user = await signupUser(email,password);
          await createUserProfile(
    user.uid,
    name,
    user.email
);

await initializeBucketLists(user.uid);

      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Could not create account");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Sign Up
        </h1>

        <p className="text-gray-500 mb-8">
          Create an account for your bucket lists.
        </p>

        <form
          onSubmit={handleSignup}
          className="space-y-5"
        >

          <div>
              <label className="block text-sm font-medium mb-2">
                  Full Name
              </label>

              <input
                  type="text"
                  value={name}
                  onChange={(e)=>setName(e.target.value)}
                  className="w-full border rounded-xl px-4 py-3"
                  required
              />
          </div>

          <div>
            
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full border rounded-xl px-4 py-3 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full border rounded-xl px-4 py-3 outline-none"
              required
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-xl"
          >
            Create Account
          </button>
        </form>

        <p className="text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-black font-medium"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;