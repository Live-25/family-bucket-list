import Navbar from "../components/layout/Navbar";
import CategoryCard from "../components/cards/CategoryCard";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../services/firebase";
import { useNavigate } from "react-router-dom";



function Home() {
const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* HERO SECTION */}
      <section className="px-8 py-24 text-center">
        <h1 className="text-6xl font-bold text-gray-900 leading-tight">
          One stop place
          <br />
          for all your lists
        </h1>

        <p className="mt-8 text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Start and explore your bucket lists,
          collaborate with family members,
          and have fun tracking memories together.
        </p>

  
      </section>

    
        <div className="mt-12 flex justify-center gap-5">

            <button
                onClick={() => navigate("/signup")}
                className="
                    bg-black
                    text-white
                    px-8
                    py-4
                    rounded-xl
                    hover:opacity-90
                "
            >
                Get Started
            </button>

            <button
                onClick={() => navigate("/login")}
                className="
                    border
                    border-gray-300
                    px-8
                    py-4
                    rounded-xl
                    hover:bg-gray-100
                "
            >
                Login
            </button>

        </div>
    </div>
  );
}

export default Home;