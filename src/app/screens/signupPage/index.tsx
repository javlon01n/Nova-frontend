import React, { useState } from "react";
import { useHistory } from "react-router-dom";
import AuthLayout from "../../components/AuthLayout";
import { T } from "../../../lib/types/common";
import { Messages } from "../../../lib/config";
import { MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";

export default function SignupPage() {
  const history = useHistory();
  const { setAuthMember } = useGlobals();
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");

  const handleUsername = (e: T) => setMemberNick(e.target.value);
  const handlePhone = (e: T) => setMemberPhone(e.target.value);
  const handlePassword = (e: T) => setMemberPassword(e.target.value);

  const handleSignupRequest = async () => {
    try {
      const isFullFill = memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFullFill) throw new Error(Messages.error3);

      const signupInput: MemberInput = { memberNick, memberPhone, memberPassword };
      const service = new MemberService();
      const result = await service.signup(signupInput);

      setAuthMember(result);
      history.push("/");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const handleKeyDown = (e: T) => {
    if (e.key === "Enter") handleSignupRequest().then();
  };

  return (
    <AuthLayout>
      <div className={"auth-card"}>
        <h2 className={"auth-title"}>Create an Account</h2>
        <p className={"auth-sub"}>Join NOVA — trendy styles for men, women &amp; kids.</p>

        <div className={"auth-field"}>
          <label>Username</label>
          <input placeholder={"yourname"} value={memberNick} onChange={handleUsername} onKeyDown={handleKeyDown} />
        </div>

        <div className={"auth-field"}>
          <label>Phone Number</label>
          <input placeholder={"+82 10 1234 5678"} value={memberPhone} onChange={handlePhone} onKeyDown={handleKeyDown} />
        </div>

        <div className={"auth-field"}>
          <label>Password</label>
          <input type={"password"} placeholder={"Create a password"} value={memberPassword} onChange={handlePassword} onKeyDown={handleKeyDown} />
        </div>

        <button className={"auth-submit"} onClick={handleSignupRequest}>Create Account</button>

        <p className={"auth-switch"}>
          Already have an account? <span onClick={() => history.push("/login")}>Sign in</span>
          <br />
          <span onClick={() => history.push("/")}>← Back to home</span>
        </p>
      </div>
    </AuthLayout>
  );
}
