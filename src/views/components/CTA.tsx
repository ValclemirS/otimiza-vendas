import React from "react";
import { CHECKOUT_URL } from "../../models/config";

const CTA: React.FC<{ children: React.ReactNode; block?: boolean; className?: string }> = ({
  children,
  block,
  className = "",
}) => (
  <a href={CHECKOUT_URL} className={`btn-cta ${block ? "btn-block" : ""} ${className}`}>
    {children}
    <span className="btn-arrow" aria-hidden>→</span>
  </a>
);

export default CTA;
