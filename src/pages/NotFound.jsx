import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import Lottie from "lottie-react";
import loadingAnimation from "../assets/congratulation.json";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="flex flex-col items-center justify-center py-8 md:py-16">
        {/* Animation */}
        <div className="flex items-center justify-center">
          <Lottie
            animationData={loadingAnimation}
            loop={true}
            className="w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80"
          />
        </div>

        {/* Error Text */}
        <div className="-mt-16 sm:-mt-36 text-center">
          <h1 className="text-6xl sm:text-9xl font-extrabold text-primary mb-4">
            404
          </h1>
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Page Not Found
          </h2>
          <p className="text-base sm:text-lg font-semibold text-muted-foreground mb-8 max-w-md mx-auto">
            Sorry, the page you are looking for doesn't exist or has been moved.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
          >
            <Home className="w-5 h-5" />
            <span>Go Home</span>
          </Link>

          <button
            onClick={() => window.history.back()}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-secondary text-foreground rounded-lg hover:bg-secondary/80 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Go Back</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
