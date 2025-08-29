import React from "react";
import ErrorBoundary from "@/components/ErrorBoundary";
import ErrorProneComponent from "@/components/ErrorProneComponent";

const Home: React.FC = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Welcome to ReactGuard 🚀</h1>
      <ErrorBoundary>
        <ErrorProneComponent />
      </ErrorBoundary>
    </div>
  );
};

export default Home;
