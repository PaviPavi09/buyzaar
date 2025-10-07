import React, { useState } from "react";

export default function Account() {
  const [isLogin, setlogin] = useState(true);
  const [name, setname] = useState("");
  const [message, setmessage] = useState("");
  const [error, seterror] = useState(""); 
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [confirmpassword, setconfirmpassword] = useState("");
  const [checkbox, setcheckbox] = useState(false);
  const [terms, setterms] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [showPassword,setShowPassword]=useState(false)

  const handlesubmit = (e) => {
    e.preventDefault();
    seterror(""); 

    if (!isLogin) {
      if (password !== confirmpassword) {
        seterror("Passwords do not match!");
        return;
      }
      if (!terms) {
        seterror("You must agree to the Terms & Policy.");
        return; 
      }
    }
    // ✅ after validation, before showing popup, set the user in localStorage
  const currentUser = {
    id: email,           // you can also use a generated id from backend
    name: name || email, // for signup use name, for login use email
    email: email,
  };
  localStorage.setItem("currentUser", JSON.stringify(currentUser));
  // Save logged-in user
localStorage.setItem("currentUser", JSON.stringify(currentUser));

// also add to users array (only add if not exists)
const users = JSON.parse(localStorage.getItem("users") || "[]");
if (!users.find(u => u.id === currentUser.id)) {
  users.unshift({...currentUser, role: "customer"});
  localStorage.setItem("users", JSON.stringify(users));
}

    if (isLogin) {
      setmessage(" Login Successful!");
    } else {
      setmessage(" Signup Successful!");
    }

    setShowPopup(true); 

    setemail("");
    setpassword("");
    setcheckbox(false);
    setterms(false);
    setname("");
    setconfirmpassword("");
  };

  return (
    <>
      <div className="account-container">
        <div className="account-group">
          <h2>{isLogin ? "Login" : "Signup"}</h2>
          <form onSubmit={handlesubmit}>
            {!isLogin && (
              <input
                type="text"
                placeholder="Your Name"
                value={name}
                onChange={(e) => setname(e.target.value)}
                required
              />
            )}
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              required
            />
            <input
              type={showPassword ? "text" : "password"} 
              placeholder="Password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              required
            />
            {isLogin && (
              <label>
                <input
                  type="checkbox"
                  checked={checkbox}
                  onChange={(e) => setcheckbox(e.target.checked)}
                />
                Remember me
              </label>
            )}
            {!isLogin && (
              <>
                <input
                  type={showPassword ? "text" : "password"} 
                  placeholder="Confirm Password"
                  value={confirmpassword}
                  onChange={(e) => setconfirmpassword(e.target.value)}
                  required
                />
                {error && <p className="error-msg">{error}</p>}
              </>
            )}
            {!isLogin && (
              <label>
                <input
                  type="checkbox"
                  checked={terms}
                  onChange={(e) => setterms(e.target.checked)}
                />
                I agree terms & Policy.
              </label>
            )}
            <button className="account-btn" type="submit">
              {isLogin ? "Login" : "Create an Account"}
            </button>
          </form>
        </div>

        <p className="toggle">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <span
            onClick={() => {
              setlogin(!isLogin);
              setmessage("");
              seterror("");
              setemail("");
              setpassword("");
              setcheckbox(false);
              setterms(false);
              setconfirmpassword("");
              setname("");
            }}
          >
            {!isLogin ? "Login" : "Create an Account"}
          </span>
        </p>
      </div>

      {showPopup && (
        <div className="popup-overlay">
          <div className="popup-card">
            <h3>{message}</h3>
            <button onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
