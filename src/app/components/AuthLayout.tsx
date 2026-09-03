import React from "react";
import NovaIntro from "./NovaIntro";
// @ts-ignore
import "../../css/auth/auth.css";

interface AuthLayoutProps {
  children: React.ReactNode;
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className={"auth-page"}>
      <div className={"auth-stage"}>
        <NovaIntro />
      </div>
      <div className={"auth-panel"}>{children}</div>
    </div>
  );
}
