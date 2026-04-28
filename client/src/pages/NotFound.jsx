import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "../components/Button.jsx";

export function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <h1 className="mb-4 text-9xl font-bold text-cyan-600">404</h1>
        <h2 className="mb-4 text-3xl font-bold text-gray-900">Page Not Found</h2>
        <p className="mx-auto mb-8 max-w-md text-gray-600">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link to="/">
          <Button>
            <Home className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
