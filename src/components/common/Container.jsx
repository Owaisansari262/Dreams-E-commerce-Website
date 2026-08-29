import { forwardRef } from "react";

const Container = forwardRef(function Container({ children, className = "" }, ref) {
  return (
    <div ref={ref} className={`container-page ${className}`}>
      {children}
    </div>
  );
});

export default Container;