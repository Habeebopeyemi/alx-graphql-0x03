import ErrorBoundary from "@/components/ErrorBoundary";
import ErrorProneComponent from "@/components/ErrorProneComponent";

const Home: React.FC = () => {
  return (
    <ErrorProneComponent />
    // <ErrorBoundary>
    // </ErrorBoundary>
  );
};

export default Home;
