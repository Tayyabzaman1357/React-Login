import { useNavigate } from "react-router-dom";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { useContext, useEffect } from "react";
import { AuthContext } from "../../context";

function Dashboard() {
  const { firebaseUser, loading } = useContext(AuthContext);
  const navigate = useNavigate();

  // If not logged in, redirect to signin
  useEffect(() => {
    if (!loading && !firebaseUser) {
      navigate("/signin");
    }
  }, [firebaseUser, loading, navigate]);

  const handleSignout = async () => {
    try {
      await signOut(auth);
      navigate("/signin");
    } catch (error) {
      console.error("Sign out failed:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-xl text-gray-600">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white">
      <div className="bg-white text-gray-800 rounded-2xl shadow-2xl p-8 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-3">Welcome to Your Dashboard 🎉</h1>
        <p className="text-gray-600 mb-6">
          Logged in as: <span className="font-semibold">{firebaseUser?.email}</span>
        </p>

        <button
          onClick={handleSignout}
          className="bg-red-500 hover:bg-red-600 text-white py-3 px-6 rounded-lg font-semibold transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
