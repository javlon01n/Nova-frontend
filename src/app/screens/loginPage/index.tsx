import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { T } from "../../../lib/types/common";
import { Messages } from "../../../lib/config";
import { LoginInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";

export default function LoginPage() {
  const history = useHistory();
  const { setAuthMember } = useGlobals();
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");

  const handleUsername = (e: T) => setMemberNick(e.target.value);
  const handlePassword = (e: T) => setMemberPassword(e.target.value);

  const handleLoginRequest = async () => {
    try {
      const isFullFill = memberNick !== "" && memberPassword !== "";
      if (!isFullFill) throw new Error(Messages.error3);

      const loginInput: LoginInput = { memberNick, memberPassword };
      const service = new MemberService();
      const result = await service.login(loginInput);

      setAuthMember(result);
      history.push("/");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const handleSubmit = (e: T) => {
    e.preventDefault();
    handleLoginRequest().then();
  };

  return (
    <AuthLayout>
      <div className={"auth-card"}>
        <h2 className={"auth-title"}>Sign In</h2>
        <p className={"auth-sub"}>Welcome back — pick up right where you left off.</p>

        <form onSubmit={handleSubmit} autoComplete={"on"}>
          <div className={"auth-field"}>
            <label htmlFor={"login-username"}>Username</label>
            <input id={"login-username"} name={"username"} autoComplete={"username"} placeholder={"yourname"} value={memberNick} onChange={handleUsername} />
          </div>

          <div className={"auth-field"}>
            <label htmlFor={"login-password"}>Password</label>
            <input id={"login-password"} name={"password"} autoComplete={"current-password"} type={"password"} placeholder={"Your password"} value={memberPassword} onChange={handlePassword} />
          </div>

          <button type={"submit"} className={"auth-submit"}>Sign In</button>
        </form>

        <p className={"auth-switch"}>
          First time here? <span onClick={() => history.push("/signup")}>Create an account</span>
          <br />
          <span onClick={() => history.push("/")}>← Back to home</span>
        </p>
      </div>
    </AuthLayout>
  );
}
