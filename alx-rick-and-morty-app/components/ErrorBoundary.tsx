import React, { ReactNode } from "react";
import * as Sentry from "@sentry/react";
import type { NextPage } from "next";
import type { ErrorProps } from "next/error";
import Error from "next/error";

const ErrorBoundary: NextPage<ErrorProps> = props => {
  return <Error statusCode={props.statusCode} />;
};

ErrorBoundary.getInitialProps = async contextData => {
  // In case this is running in a serverless function, capture the error with Sentry
  if (contextData.err) {
    await Sentry.captureException(contextData.err);
  }

  // This will contain the status code of the response
  return Error.getInitialProps(contextData);
};

export default ErrorBoundary;

// interface State {
//   hasError: boolean;
// }

// interface ErrorBoundaryProps {
//   children: ReactNode;
// }

// class ErrorBoundary extends React.Component<ErrorBoundaryProps, State> {
//   constructor(props: ErrorBoundaryProps) {
//     super(props);
//     this.state = { hasError: false };
//   }

//   static getDerivedStateFromError(error: Error): State {
//     return { hasError: true };
//   }

//   componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
//     Sentry.captureException(error, { extra: { ...errorInfo } });
//   }

//   render() {
//     if (this.state.hasError) {
//       return (
//         <div>
//           <h2>Oops, there is an error!</h2>
//           <button onClick={() => this.setState({ hasError: false })}>
//             Try again?
//           </button>
//         </div>
//       );
//     }

//     return this.props.children;
//   }
// }

// export default ErrorBoundary;

/**
 * Key Concepts
Error Boundaries: Special React components that catch JavaScript errors anywhere in their child component tree
Component Lifecycle Methods: Using getDerivedStateFromError and componentDidCatch to handle errors
Error Monitoring: Integrating services like Sentry for production error tracking
Fallback UI: Providing user-friendly error messages when components fail
Error Recovery: Implementing “Try again” functionality for users
 */
