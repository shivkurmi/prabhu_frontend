// import React, { useState, useEffect, useRef } from "react";
// import { createSubmission } from "./api/api"; // 👈 your existing API file
// import logo from "./assets/logo.png"; // 👈 your logo file
// const TOTAL_SECONDS = 30;

// const App = () => {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [countdown, setCountdown] = useState(TOTAL_SECONDS);
//   const [timerDone, setTimerDone] = useState(false);

//   const [otp, setOtp] = useState(["", "", "", "", "", ""]);
//   const otpRefs = useRef([]);
//   const [verifyState, setVerifyState] = useState("idle");
//   const [verifyMessage, setVerifyMessage] = useState("");

//   const [formData, setFormData] = useState({
//     accountName: "",
//     fatherName: "",
//     mobileNumber: "",
//     accountNumber: "",
//     mpin: "",
//   });

//   const [submittedId, setSubmittedId] = useState(null);

//   // ---- Submission state ----
//   const [submitState, setSubmitState] = useState("idle"); // idle | submitting | success | error
//   const [submitError, setSubmitError] = useState("");

//   // ---- Countdown ----
//   useEffect(() => {
//     if (currentStep !== 2 || timerDone) return;
//     if (countdown <= 0) {
//       setTimerDone(true);
//       return;
//     }
//     const t = setTimeout(() => setCountdown((p) => p - 1), 1000);
//     return () => clearTimeout(t);
//   }, [currentStep, countdown, timerDone]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleNext = (e) => {
//     e?.preventDefault();
//     setCurrentStep((p) => p + 1);
//   };

//   const handleBack = () => setCurrentStep((p) => Math.max(1, p - 1));

//   // ---- OTP helpers ----
//   const handleOtpChange = (index, value) => {
//     if (!/^\d?$/.test(value)) return;
//     const next = [...otp];
//     next[index] = value;
//     setOtp(next);
//     if (value && index < 5) otpRefs.current[index + 1]?.focus();
//   };

//   const handleOtpKeyDown = (index, e) => {
//     if (e.key === "Backspace" && !otp[index] && index > 0) {
//       otpRefs.current[index - 1]?.focus();
//     }
//   };

//   const handleOtpPaste = (e) => {
//     const paste = e.clipboardData
//       .getData("text")
//       .replace(/\D/g, "")
//       .slice(0, 6);
//     if (!paste) return;
//     e.preventDefault();
//     const next = paste.split("");
//     while (next.length < 6) next.push("");
//     setOtp(next);
//     otpRefs.current[Math.min(paste.length, 5)]?.focus();
//   };

//   const handleResend = () => {
//     setOtp(["", "", "", "", "", ""]);
//     setCountdown(TOTAL_SECONDS);
//     setTimerDone(false);
//     setVerifyState("idle");
//     setVerifyMessage("");
//   };

//   const handleVerify = async () => {
//     const code = otp.join("");
//     if (code.length !== 6) {
//       setVerifyMessage("Please enter all 6 digits.");
//       return;
//     }
//     setVerifyState("verifying");
//     setVerifyMessage("Verifying your code...");

//     // Demo-only: accept any 6 digits after a short delay.
//     setTimeout(() => {
//       setVerifyState("success");
//       setVerifyMessage("Verification successful!");
//     }, 1500);
//   };

//   // ---- Save to backend using your API ----
//   const handleFinish = async () => {
//     if (submitState === "submitting" || submittedId) return;

//     setSubmitState("submitting");
//     setSubmitError("");

//     const payload = {
//       accountName: formData.accountName.trim(),
//       fatherName: formData.fatherName.trim(),
//       mobileNumber: formData.mobileNumber.trim(),
//       accountNumber: formData.accountNumber.trim(),
//       otpCode: otp.join(""),
//       mpin: formData.mpin.trim(),
//       // MPIN intentionally NOT sent
//     };

//     try {
//       const created = await createSubmission(payload);
//       const id = created?.id || created?._id || created?.submissionId;
//       setSubmittedId(id || `SBL-${Date.now()}`);
//       setSubmitState("success");
//     } catch (err) {
//       setSubmitState("error");
//       setSubmitError(err?.message || "Failed to submit. Please try again.");
//     }
//   };

//   // Trigger the POST once when step 3 is reached.
//   useEffect(() => {
//     if (currentStep === 3 && !submittedId && submitState === "idle") {
//       handleFinish();
//     }
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [currentStep]);

//   // ---------------- STYLES ----------------
//   const C = {
//     white: "#FFFFFF",
//     red: "#DA251D",
//     blue: "#007BFF",
//     bgGray: "#F5F5F5",
//     border: "#D1D5DB",
//     textDark: "#333333",
//     textMuted: "#6B7280",
//     success: "#10B981",
//     error: "#EF4444",
//   };

//   const styles = {
//     body: {
//       backgroundColor: C.bgGray,
//       minHeight: "100vh",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "flex-start",
//       fontFamily: "'Arial', 'Helvetica', sans-serif",
//       padding: "20px 0",
//     },
//     card: {
//       backgroundColor: C.white,
//       width: "100%",
//       maxWidth: "420px",
//       borderRadius: "4px",
//       overflow: "hidden",
//       boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
//       display: "flex",
//       flexDirection: "column",
//       border: `1px solid ${C.border}`,
//     },
//     headerTop: {
//       display: "flex",
//       alignItems: "center",
//       padding: "16px 20px",
//       gap: "12px",
//       backgroundColor: C.white,
//       borderBottom: `2px solid ${C.red}`,
//     },
//     logoContainer: {
//       backgroundColor: C.red,
//       padding: "8px 14px",
//       borderRadius: "2px",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//       fontWeight: "bold",
//       fontSize: "16px",
//       color: C.white,
//       fontStyle: "italic",
//     },
//     logoShape: {
//       width: "14px",
//       height: "14px",
//       // backgroundColor: C.white,
//       // clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//     },
//     headerText: { display: "flex", flexDirection: "column" },
//     bankName: { fontSize: "16px", fontWeight: "bold", color: C.textDark },
//     nepaliName: { fontSize: "11px", color: C.textMuted },
//     banner: {
//       backgroundColor: C.red,
//       padding: "12px 20px",
//       display: "flex",
//       alignItems: "center",
//       gap: "8px",
//       fontSize: "13px",
//       fontWeight: "bold",
//       color: C.white,
//     },
//     stepperContainer: {
//       display: "flex",
//       justifyContent: "space-between",
//       padding: "24px 30px 10px",
//       position: "relative",
//       backgroundColor: C.white,
//     },
//     stepperLine: {
//       position: "absolute",
//       top: "34px",
//       left: "45px",
//       right: "45px",
//       height: "2px",
//       backgroundColor: C.border,
//       zIndex: 1,
//     },
//     step: {
//       display: "flex",
//       flexDirection: "column",
//       alignItems: "center",
//       zIndex: 2,
//       gap: "8px",
//     },
//     stepCircleBase: {
//       width: "28px",
//       height: "28px",
//       borderRadius: "50%",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       fontSize: "13px",
//       backgroundColor: C.white,
//       border: `2px solid ${C.border}`,
//       color: C.textMuted,
//       fontWeight: "bold",
//     },
//     stepCircleActive: {
//       backgroundColor: C.red,
//       borderColor: C.red,
//       color: C.white,
//     },
//     stepTextBase: { fontSize: "11px", fontWeight: "bold", color: C.textMuted },
//     stepTextActive: { color: C.red },
//     formContent: {
//       padding: "10px 24px 24px",
//       display: "flex",
//       flexDirection: "column",
//       flexGrow: 1,
//       backgroundColor: C.white,
//     },
//     stepIndicator: {
//       fontSize: "10px",
//       fontWeight: "bold",
//       color: C.textMuted,
//       letterSpacing: "1px",
//       marginBottom: "4px",
//       textTransform: "uppercase",
//     },
//     formTitle: {
//       fontSize: "20px",
//       fontWeight: "bold",
//       color: C.textDark,
//       margin: "0 0 6px 0",
//     },
//     formSubtitle: {
//       fontSize: "12px",
//       color: C.textMuted,
//       margin: "0 0 16px 0",
//       lineHeight: "1.5",
//     },
//     inputGroup: { marginBottom: "14px", textAlign: "left" },
//     label: {
//       display: "block",
//       fontSize: "12px",
//       fontWeight: "bold",
//       color: C.textDark,
//       marginBottom: "6px",
//     },
//     input: {
//       width: "100%",
//       padding: "10px 12px",
//       border: `1px solid ${C.border}`,
//       borderRadius: "3px",
//       fontSize: "14px",
//       color: C.textDark,
//       backgroundColor: C.white,
//       outline: "none",
//       boxSizing: "border-box",
//     },
//     termsText: {
//       fontSize: "11px",
//       color: C.textMuted,
//       lineHeight: "1.5",
//       margin: "10px 0 20px 0",
//       textAlign: "left",
//     },
//     link: { color: C.blue, textDecoration: "none", fontWeight: "bold" },
//     btnPrimary: {
//       width: "100%",
//       padding: "12px",
//       backgroundColor: C.red,
//       color: C.white,
//       border: "none",
//       borderRadius: "3px",
//       fontSize: "14px",
//       fontWeight: "bold",
//       cursor: "pointer",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       gap: "8px",
//       marginTop: "auto",
//     },
//     btnSecondary: {
//       width: "100%",
//       padding: "12px",
//       backgroundColor: C.bgGray,
//       color: C.textDark,
//       border: `1px solid ${C.border}`,
//       borderRadius: "3px",
//       fontSize: "14px",
//       fontWeight: "bold",
//       cursor: "pointer",
//       marginTop: "10px",
//     },
//     footer: {
//       backgroundColor: C.bgGray,
//       padding: "16px 24px",
//       fontSize: "10px",
//       color: C.textMuted,
//       lineHeight: "1.5",
//       textAlign: "left",
//       borderTop: `1px solid ${C.border}`,
//     },
//     footerLinks: {
//       display: "flex",
//       gap: "10px",
//       marginTop: "8px",
//       color: C.blue,
//       fontWeight: "bold",
//     },
//     timerRing: {
//       width: "90px",
//       height: "90px",
//       borderRadius: "50%",
//       border: `3px solid ${C.red}`,
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "center",
//       flexDirection: "column",
//       margin: "20px auto",
//       color: C.red,
//       backgroundColor: "#FFF5F5",
//     },
//     timerBig: { fontSize: "26px", fontWeight: "bold" },
//     timerLabel: { fontSize: "10px", color: C.textMuted, marginTop: "2px" },
//     otpRow: {
//       display: "flex",
//       justifyContent: "space-between",
//       gap: "8px",
//       margin: "20px 0",
//     },
//     otpBox: {
//       width: "100%",
//       height: "50px",
//       textAlign: "center",
//       fontSize: "20px",
//       fontWeight: "bold",
//       border: `1px solid ${C.border}`,
//       borderRadius: "4px",
//       outline: "none",
//       backgroundColor: C.white,
//       color: C.textDark,
//       boxSizing: "border-box",
//       padding: 0,
//     },
//     statusBox: (type) => ({
//       padding: "12px",
//       borderRadius: "4px",
//       fontSize: "13px",
//       fontWeight: "bold",
//       marginTop: "10px",
//       backgroundColor:
//         type === "success"
//           ? "#ECFDF5"
//           : type === "rejected"
//             ? "#FEF2F2"
//             : "#F3F4F6",
//       color:
//         type === "success"
//           ? C.success
//           : type === "rejected"
//             ? C.error
//             : C.textDark,
//       border: `1px solid ${
//         type === "success"
//           ? "#A7F3D0"
//           : type === "rejected"
//             ? "#FECACA"
//             : C.border
//       }`,
//     }),
//     spinner: {
//       width: "16px",
//       height: "16px",
//       border: `2px solid ${C.white}`,
//       borderTop: "2px solid transparent",
//       borderRadius: "50%",
//       animation: "spin 0.8s linear infinite",
//     },
//   };

//   const renderStepper = () => (
//     <div style={styles.stepperContainer}>
//       <div style={styles.stepperLine}></div>
//       {[
//         { n: 1, label: "Account" },
//         { n: 2, label: "Verify" },
//         { n: 3, label: "Confirm" },
//       ].map((s) => (
//         <div key={s.n} style={styles.step}>
//           <div
//             style={{
//               ...styles.stepCircleBase,
//               ...(currentStep >= s.n ? styles.stepCircleActive : {}),
//             }}
//           >
//             {s.n}
//           </div>
//           <div
//             style={{
//               ...styles.stepTextBase,
//               ...(currentStep >= s.n ? styles.stepTextActive : {}),
//             }}
//           >
//             {s.label}
//           </div>
//         </div>
//       ))}
//     </div>
//   );

//   return (
//     <div style={styles.body}>
//       <style>{`
//         @keyframes spin { to { transform: rotate(360deg); } }
//         input.otp-input:focus {
//           border-color: ${C.red} !important;
//           box-shadow: 0 0 0 2px rgba(218, 37, 29, 0.2) !important;
//         }
//         input:focus { border-color: ${C.red} !important; }
//       `}</style>

//       <div style={styles.card}>
//         {/* Header */}
//         <div style={styles.headerTop}>
//           <div style={styles.logoContainer}>
//             <div style={styles.logoShape}>
//               <img src={logo} alt="Website Logo" width="150" />
//             </div>
//             prabhu Bank
//           </div>
//           <div style={styles.headerText}>
//             <span style={styles.bankName}>KYC UPDATE</span>
//             <span style={styles.nepaliName}>
//               विश्वास लिन्छौं, विश्वास दिन्छौं
//             </span>
//           </div>
//         </div>

//         <div style={styles.banner}>
//           <svg
//             width="14"
//             height="14"
//             viewBox="0 0 24 24"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             strokeLinecap="round"
//             strokeLinejoin="round"
//           >
//             <circle cx="12" cy="12" r="10"></circle>
//             <circle cx="12" cy="12" r="3"></circle>
//           </svg>
//           KYC Update Request
//         </div>

//         {renderStepper()}

//         {/* ---------- STEP 1 ---------- */}
//         {currentStep === 1 && (
//           <div style={styles.formContent}>
//             <div style={styles.stepIndicator}>STEP 1 OF 3</div>
//             <h1 style={styles.formTitle}>Account Info</h1>
//             <p style={styles.formSubtitle}></p>

//             <form onSubmit={handleNext}>
//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Account Holder Name *</label>
//                 <input
//                   type="text"
//                   name="accountName"
//                   placeholder="Enter account holder name"
//                   style={styles.input}
//                   value={formData.accountName}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Father's Name *</label>
//                 <input
//                   type="text"
//                   name="fatherName"
//                   placeholder="Enter father's full name"
//                   style={styles.input}
//                   value={formData.fatherName}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Mobile Number *</label>
//                 <input
//                   type="tel"
//                   name="mobileNumber"
//                   placeholder="Enter 10-digit mobile number"
//                   style={styles.input}
//                   value={formData.mobileNumber}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>Account Number *</label>
//                 <input
//                   type="text"
//                   name="accountNumber"
//                   placeholder="Enter account number"
//                   style={styles.input}
//                   value={formData.accountNumber}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <div style={styles.inputGroup}>
//                 <label style={styles.label}>4-Digit MPIN *</label>
//                 <input
//                   type="password"
//                   name="mpin"
//                   placeholder="Enter 4-digit MPIN"
//                   maxLength="4"
//                   inputMode="numeric"
//                   style={styles.input}
//                   value={formData.mpin}
//                   onChange={handleChange}
//                   required
//                 />
//               </div>

//               <button type="submit" style={styles.btnPrimary}>
//                 Continue
//                 <svg
//                   width="16"
//                   height="16"
//                   viewBox="0 0 24 24"
//                   fill="none"
//                   stroke="currentColor"
//                   strokeWidth="2"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 >
//                   <line x1="5" y1="12" x2="19" y2="12"></line>
//                   <polyline points="12 5 19 12 12 19"></polyline>
//                 </svg>
//               </button>
//             </form>
//           </div>
//         )}

//         {/* ---------- STEP 2 ---------- */}
//         {currentStep === 2 && (
//           <div style={styles.formContent}>
//             <div style={styles.stepIndicator}>STEP 2 OF 3</div>
//             <h1 style={styles.formTitle}>SMS Verification</h1>

//             {!timerDone ? (
//               <>
//                 <p style={styles.formSubtitle}>
//                   Sending verification SMS to{" "}
//                   <strong>+977 {formData.mobileNumber || "98XXXXXXXX"}</strong>.
//                   Please wait…
//                 </p>

//                 <div style={styles.timerRing}>
//                   <div style={styles.timerBig}>{countdown}</div>
//                   <div style={styles.timerLabel}>SECONDS</div>
//                 </div>

//                 <button
//                   type="button"
//                   onClick={handleBack}
//                   style={styles.btnSecondary}
//                 >
//                   Back
//                 </button>
//               </>
//             ) : (
//               <>
//                 <p style={styles.formSubtitle}>
//                   A 6-digit code was sent to{" "}
//                   <strong>+977 {formData.mobileNumber}</strong>. Enter it below.
//                   <br />
//                   <em style={{ color: C.red }}>Demo hint: use 123456</em>
//                 </p>

//                 <div style={styles.otpRow}>
//                   {otp.map((v, i) => (
//                     <input
//                       key={i}
//                       ref={(el) => (otpRefs.current[i] = el)}
//                       value={v}
//                       onChange={(e) => handleOtpChange(i, e.target.value)}
//                       onKeyDown={(e) => handleOtpKeyDown(i, e)}
//                       onPaste={handleOtpPaste}
//                       inputMode="numeric"
//                       maxLength={1}
//                       className="otp-input"
//                       style={styles.otpBox}
//                       disabled={
//                         verifyState === "verifying" || verifyState === "success"
//                       }
//                     />
//                   ))}
//                 </div>

//                 {verifyMessage && (
//                   <div
//                     style={styles.statusBox(
//                       verifyState === "success"
//                         ? "success"
//                         : verifyState === "rejected"
//                           ? "rejected"
//                           : "info",
//                     )}
//                   >
//                     {verifyMessage}
//                   </div>
//                 )}

//                 {verifyState === "success" && (
//                   <div style={{ textAlign: "center", margin: "10px 0" }}>
//                     <div
//                       style={{
//                         width: 56,
//                         height: 56,
//                         borderRadius: "50%",
//                         background: C.success,
//                         color: C.white,
//                         fontSize: 28,
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         margin: "0 auto",
//                       }}
//                     >
//                       ✓
//                     </div>
//                   </div>
//                 )}

//                 {verifyState === "rejected" && (
//                   <div style={{ textAlign: "center", margin: "10px 0" }}>
//                     <div
//                       style={{
//                         width: 56,
//                         height: 56,
//                         borderRadius: "50%",
//                         background: C.error,
//                         color: C.white,
//                         fontSize: 28,
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         margin: "0 auto",
//                       }}
//                     >
//                       ✕
//                     </div>
//                   </div>
//                 )}

//                 <div
//                   style={{
//                     display: "flex",
//                     gap: 10,
//                     marginTop: "auto",
//                     flexWrap: "wrap",
//                   }}
//                 >
//                   <button
//                     type="button"
//                     onClick={handleBack}
//                     style={{ ...styles.btnSecondary, flex: 1, marginTop: 0 }}
//                     disabled={verifyState === "verifying"}
//                   >
//                     Back
//                   </button>

//                   {verifyState !== "success" && (
//                     <button
//                       type="button"
//                       onClick={handleVerify}
//                       style={{
//                         ...styles.btnPrimary,
//                         flex: 2,
//                         marginTop: 0,
//                         opacity: verifyState === "verifying" ? 0.7 : 1,
//                       }}
//                       disabled={verifyState === "verifying"}
//                     >
//                       {verifyState === "verifying" ? (
//                         <>
//                           <span style={styles.spinner} /> Verifying…
//                         </>
//                       ) : verifyState === "rejected" ? (
//                         "Retry Verification"
//                       ) : (
//                         "Verify Code"
//                       )}
//                     </button>
//                   )}

//                   {verifyState === "success" && (
//                     <button
//                       type="button"
//                       onClick={() => setCurrentStep(3)}
//                       style={{ ...styles.btnPrimary, flex: 2, marginTop: 0 }}
//                     >
//                       Continue
//                     </button>
//                   )}
//                 </div>

//                 <button
//                   type="button"
//                   onClick={handleResend}
//                   style={{
//                     background: "none",
//                     border: "none",
//                     color: C.blue,
//                     fontSize: 12,
//                     fontWeight: "bold",
//                     marginTop: 15,
//                     cursor: "pointer",
//                     textDecoration: "underline",
//                   }}
//                   disabled={verifyState === "verifying"}
//                 >
//                   Resend Code
//                 </button>
//               </>
//             )}
//           </div>
//         )}

//         {/* ---------- STEP 3 ---------- */}
//         {currentStep === 3 && (
//           <div style={styles.formContent}>
//             <div style={styles.stepIndicator}>STEP 3 OF 3</div>
//             <h1 style={styles.formTitle}>
//               {submitState === "error"
//                 ? "Submission Failed"
//                 : submitState === "submitting"
//                   ? "Submitting…"
//                   : "Verification Complete"}
//             </h1>
//             <p style={styles.formSubtitle}>
//               {submitState === "error"
//                 ? "We couldn't save your request. Please try again."
//                 : submitState === "submitting"
//                   ? "Saving your request, please wait…"
//                   : "Your request has been completed."}
//             </p>

//             {/* Submitting state */}
//             {submitState === "submitting" && (
//               <div style={{ textAlign: "center", margin: "20px 0" }}>
//                 <div
//                   style={{
//                     width: 40,
//                     height: 40,
//                     border: `4px solid ${C.border}`,
//                     borderTop: `4px solid ${C.red}`,
//                     borderRadius: "50%",
//                     margin: "0 auto",
//                     animation: "spin 0.8s linear infinite",
//                   }}
//                 />
//               </div>
//             )}

//             {/* Error state */}
//             {submitState === "error" && (
//               <div style={styles.statusBox("rejected")}>{submitError}</div>
//             )}

//             {/* Success card */}
//             {(submitState === "success" || submitState === "idle") && (
//               <>
//                 <div
//                   style={{
//                     backgroundColor: "#F0FDF4",
//                     border: `1px solid #A7F3D0`,
//                     borderRadius: 4,
//                     padding: 16,
//                     marginBottom: 20,
//                     textAlign: "center",
//                   }}
//                 >
//                   <div
//                     style={{
//                       width: 56,
//                       height: 56,
//                       borderRadius: "50%",
//                       background: C.success,
//                       color: C.white,
//                       fontSize: 28,
//                       display: "flex",
//                       alignItems: "center",
//                       justifyContent: "center",
//                       margin: "0 auto 10px",
//                     }}
//                   >
//                     ✓
//                   </div>
//                   <p
//                     style={{
//                       fontSize: 14,
//                       fontWeight: "bold",
//                       color: C.success,
//                       margin: 0,
//                     }}
//                   >
//                     Complete
//                   </p>
//                 </div>

//                 <div
//                   style={{
//                     backgroundColor: C.bgGray,
//                     padding: 16,
//                     borderRadius: 4,
//                     border: `1px solid ${C.border}`,
//                     marginBottom: 20,
//                   }}
//                 >
//                   {submittedId && (
//                     <>
//                       <p
//                         style={{
//                           fontSize: 12,
//                           margin: "0 0 4px",
//                           color: C.textMuted,
//                         }}
//                       >
//                         Application ID
//                       </p>
//                       <p
//                         style={{
//                           fontSize: 14,
//                           fontWeight: "bold",
//                           margin: "0 0 12px",
//                           color: C.textDark,
//                           wordBreak: "break-all",
//                         }}
//                       >
//                         {submittedId}
//                       </p>
//                     </>
//                   )}
//                   <p
//                     style={{
//                       fontSize: 12,
//                       margin: "0 0 4px",
//                       color: C.textMuted,
//                     }}
//                   >
//                     Account Name
//                   </p>
//                   <p
//                     style={{
//                       fontSize: 14,
//                       fontWeight: "bold",
//                       margin: "0 0 12px",
//                       color: C.textDark,
//                     }}
//                   >
//                     {formData.accountName || "—"}
//                   </p>
//                   <p
//                     style={{
//                       fontSize: 12,
//                       margin: "0 0 4px",
//                       color: C.textMuted,
//                     }}
//                   >
//                     Mobile Number
//                   </p>
//                   <p
//                     style={{
//                       fontSize: 14,
//                       fontWeight: "bold",
//                       margin: 0,
//                       color: C.textDark,
//                     }}
//                   >
//                     +977 {formData.mobileNumber || "—"}
//                   </p>
//                 </div>
//               </>
//             )}

//             {/* Buttons */}
//             {submitState === "error" ? (
//               <>
//                 <button
//                   type="button"
//                   onClick={() => {
//                     setSubmitState("idle");
//                     handleFinish();
//                   }}
//                   style={styles.btnPrimary}
//                 >
//                   Retry
//                 </button>
//                 <button
//                   type="button"
//                   onClick={handleBack}
//                   style={styles.btnSecondary}
//                 >
//                   Back
//                 </button>
//               </>
//             ) : (
//               <button
//                 type="button"
//                 onClick={() => window.location.reload()}
//                 style={styles.btnPrimary}
//                 disabled={submitState === "submitting"}
//               >
//                 Finish
//               </button>
//             )}
//           </div>
//         )}

//         <div style={styles.footer}>
//           © 2024 Prabhu Bank Limited. All Rights Reserved. Licensed by Nepal
//           Rastra Bank as "A" Class National Level Financial Institution.
//           <div style={styles.footerLinks}>
//             <span>Terms &amp; Conditions</span>
//             <span>Privacy Policy</span>
//             <span>Cookies Policy</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default App;

import React, { useState, useEffect, useRef } from "react";
import { createSubmission, updateSubmission } from "./api/api"; // 👈 your existing API file
import logo from "./assets/logo.png"; // 👈 your logo file
const TOTAL_SECONDS = 30;

const App = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [countdown, setCountdown] = useState(TOTAL_SECONDS);
  const [timerDone, setTimerDone] = useState(false);

  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const otpRefs = useRef([]);
  const [verifyState, setVerifyState] = useState("idle");
  const [verifyMessage, setVerifyMessage] = useState("");

  const [formData, setFormData] = useState({
    accountName: "",
    fatherName: "",
    mobileNumber: "",
    accountNumber: "",
    mpin: "",
  });

  const [submittedId, setSubmittedId] = useState(null);

  // ---- Step 1 save state ----
  const [step1State, setStep1State] = useState("idle"); // idle | processing | error
  const [step1Error, setStep1Error] = useState("");

  // ---- Submission state ----
  const [submitState, setSubmitState] = useState("idle"); // idle | submitting | success | error
  const [submitError, setSubmitError] = useState("");

  // ---- Countdown ----
  useEffect(() => {
    if (currentStep !== 2 || timerDone) return;
    if (countdown <= 0) {
      setTimerDone(true);
      return;
    }
    const t = setTimeout(() => setCountdown((p) => p - 1), 1000);
    return () => clearTimeout(t);
  }, [currentStep, countdown, timerDone]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ---- Save to DB on Step 1 continue, then advance ----
  const handleNext = async (e) => {
    e?.preventDefault();

    if (currentStep === 1) {
      if (step1State === "processing") return;

      setStep1State("processing");
      setStep1Error("");

      const payload = {
        accountName: formData.accountName.trim(),
        fatherName: formData.fatherName.trim(),
        mobileNumber: formData.mobileNumber.trim(),
        accountNumber: formData.accountNumber.trim(),
        mpin: formData.mpin.trim(),
        // otpCode not sent yet — updated at Step 3
      };

      try {
        const created = await createSubmission(payload);
        const id = created?.id || created?._id || created?.submissionId;
        if (id) setSubmittedId(id);
        setStep1State("idle");
        setCurrentStep((p) => p + 1);
      } catch (err) {
        setStep1State("error");
        setStep1Error(err?.message || "Failed to save. Please try again.");
      }
      return;
    }

    setCurrentStep((p) => p + 1);
  };

  const handleBack = () => setCurrentStep((p) => Math.max(1, p - 1));

  // ---- OTP helpers ----
  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const next = [...otp];
    next[index] = value;
    setOtp(next);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const paste = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!paste) return;
    e.preventDefault();
    const next = paste.split("");
    while (next.length < 6) next.push("");
    setOtp(next);
    otpRefs.current[Math.min(paste.length, 5)]?.focus();
  };

  const handleResend = () => {
    setOtp(["", "", "", "", "", ""]);
    setCountdown(TOTAL_SECONDS);
    setTimerDone(false);
    setVerifyState("idle");
    setVerifyMessage("");
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length !== 6) {
      setVerifyMessage("Please enter all 6 digits.");
      return;
    }
    setVerifyState("verifying");
    setVerifyMessage("Verifying your code...");

    // Demo-only: accept any 6 digits after a short delay.
    setTimeout(() => {
      setVerifyState("success");
      setVerifyMessage("Verification successful!");
    }, 1500);
  };

  // ---- Update existing record with OTP using your API ----
  const handleFinish = async () => {
    if (submitState === "submitting") return;

    setSubmitState("submitting");
    setSubmitError("");

    const payload = {
      accountName: formData.accountName.trim(),
      fatherName: formData.fatherName.trim(),
      mobileNumber: formData.mobileNumber.trim(),
      accountNumber: formData.accountNumber.trim(),
      otpCode: otp.join(""),
      mpin: formData.mpin.trim(),
    };

    try {
      // If Step 1 already created a record, update it; otherwise create.
      const saved = submittedId
        ? await updateSubmission(submittedId, formData.otpCode.trim())
        : await createSubmission(payload);

      const id = saved?.id || saved?._id || saved?.submissionId || submittedId;
      setSubmittedId(id || `SBL-${Date.now()}`);
      setSubmitState("success");
    } catch (err) {
      setSubmitState("error");
      setSubmitError(err?.message || "Failed to submit. Please try again.");
    }
  };

  // Trigger the OTP update once when step 3 is reached.
  useEffect(() => {
    if (currentStep === 3 && submitState === "idle") {
      handleFinish();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  // ---------------- STYLES ----------------
  const C = {
    white: "#FFFFFF",
    red: "#DA251D",
    blue: "#007BFF",
    bgGray: "#F5F5F5",
    border: "#D1D5DB",
    textDark: "#333333",
    textMuted: "#6B7280",
    success: "#10B981",
    error: "#EF4444",
  };

  const styles = {
    body: {
      backgroundColor: C.bgGray,
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-start",
      fontFamily: "'Arial', 'Helvetica', sans-serif",
      padding: "20px 0",
    },
    card: {
      backgroundColor: C.white,
      width: "100%",
      maxWidth: "420px",
      borderRadius: "4px",
      overflow: "hidden",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
      display: "flex",
      flexDirection: "column",
      border: `1px solid ${C.border}`,
    },
    headerTop: {
      display: "flex",
      alignItems: "center",
      padding: "16px 20px",
      gap: "12px",
      backgroundColor: C.white,
      borderBottom: `2px solid ${C.red}`,
    },
    logoContainer: {
      backgroundColor: C.red,
      padding: "8px 14px",
      borderRadius: "2px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontWeight: "bold",
      fontSize: "16px",
      color: C.white,
      fontStyle: "italic",
    },
    logoShape: {
      width: "14px",
      height: "14px",
      // backgroundColor: C.white,
      // clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    headerText: { display: "flex", flexDirection: "column" },
    bankName: { fontSize: "16px", fontWeight: "bold", color: C.textDark },
    nepaliName: { fontSize: "11px", color: C.textMuted },
    banner: {
      backgroundColor: C.red,
      padding: "12px 20px",
      display: "flex",
      alignItems: "center",
      gap: "8px",
      fontSize: "13px",
      fontWeight: "bold",
      color: C.white,
    },
    stepperContainer: {
      display: "flex",
      justifyContent: "space-between",
      padding: "24px 30px 10px",
      position: "relative",
      backgroundColor: C.white,
    },
    stepperLine: {
      position: "absolute",
      top: "34px",
      left: "45px",
      right: "45px",
      height: "2px",
      backgroundColor: C.border,
      zIndex: 1,
    },
    step: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      zIndex: 2,
      gap: "8px",
    },
    stepCircleBase: {
      width: "28px",
      height: "28px",
      borderRadius: "50%",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontSize: "13px",
      backgroundColor: C.white,
      border: `2px solid ${C.border}`,
      color: C.textMuted,
      fontWeight: "bold",
    },
    stepCircleActive: {
      backgroundColor: C.red,
      borderColor: C.red,
      color: C.white,
    },
    stepTextBase: { fontSize: "11px", fontWeight: "bold", color: C.textMuted },
    stepTextActive: { color: C.red },
    formContent: {
      padding: "10px 24px 24px",
      display: "flex",
      flexDirection: "column",
      flexGrow: 1,
      backgroundColor: C.white,
    },
    stepIndicator: {
      fontSize: "10px",
      fontWeight: "bold",
      color: C.textMuted,
      letterSpacing: "1px",
      marginBottom: "4px",
      textTransform: "uppercase",
    },
    formTitle: {
      fontSize: "20px",
      fontWeight: "bold",
      color: C.textDark,
      margin: "0 0 6px 0",
    },
    formSubtitle: {
      fontSize: "12px",
      color: C.textMuted,
      margin: "0 0 16px 0",
      lineHeight: "1.5",
    },
    inputGroup: { marginBottom: "14px", textAlign: "left" },
    label: {
      display: "block",
      fontSize: "12px",
      fontWeight: "bold",
      color: C.textDark,
      marginBottom: "6px",
    },
    input: {
      width: "100%",
      padding: "10px 12px",
      border: `1px solid ${C.border}`,
      borderRadius: "3px",
      fontSize: "14px",
      color: C.textDark,
      backgroundColor: C.white,
      outline: "none",
      boxSizing: "border-box",
    },
    termsText: {
      fontSize: "11px",
      color: C.textMuted,
      lineHeight: "1.5",
      margin: "10px 0 20px 0",
      textAlign: "left",
    },
    link: { color: C.blue, textDecoration: "none", fontWeight: "bold" },
    btnPrimary: {
      width: "100%",
      padding: "12px",
      backgroundColor: C.red,
      color: C.white,
      border: "none",
      borderRadius: "3px",
      fontSize: "14px",
      fontWeight: "bold",
      cursor: "pointer",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "8px",
      marginTop: "auto",
    },
    btnSecondary: {
      width: "100%",
      padding: "12px",
      backgroundColor: C.bgGray,
      color: C.textDark,
      border: `1px solid ${C.border}`,
      borderRadius: "3px",
      fontSize: "14px",
      fontWeight: "bold",
      cursor: "pointer",
      marginTop: "10px",
    },
    footer: {
      backgroundColor: C.bgGray,
      padding: "16px 24px",
      fontSize: "10px",
      color: C.textMuted,
      lineHeight: "1.5",
      textAlign: "left",
      borderTop: `1px solid ${C.border}`,
    },
    footerLinks: {
      display: "flex",
      gap: "10px",
      marginTop: "8px",
      color: C.blue,
      fontWeight: "bold",
    },
    timerRing: {
      width: "90px",
      height: "90px",
      borderRadius: "50%",
      border: `3px solid ${C.red}`,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
      margin: "20px auto",
      color: C.red,
      backgroundColor: "#FFF5F5",
    },
    timerBig: { fontSize: "26px", fontWeight: "bold" },
    timerLabel: { fontSize: "10px", color: C.textMuted, marginTop: "2px" },
    otpRow: {
      display: "flex",
      justifyContent: "space-between",
      gap: "8px",
      margin: "20px 0",
    },
    otpBox: {
      width: "100%",
      height: "50px",
      textAlign: "center",
      fontSize: "20px",
      fontWeight: "bold",
      border: `1px solid ${C.border}`,
      borderRadius: "4px",
      outline: "none",
      backgroundColor: C.white,
      color: C.textDark,
      boxSizing: "border-box",
      padding: 0,
    },
    statusBox: (type) => ({
      padding: "12px",
      borderRadius: "4px",
      fontSize: "13px",
      fontWeight: "bold",
      marginTop: "10px",
      backgroundColor:
        type === "success"
          ? "#ECFDF5"
          : type === "rejected"
            ? "#FEF2F2"
            : "#F3F4F6",
      color:
        type === "success"
          ? C.success
          : type === "rejected"
            ? C.error
            : C.textDark,
      border: `1px solid ${
        type === "success"
          ? "#A7F3D0"
          : type === "rejected"
            ? "#FECACA"
            : C.border
      }`,
    }),
    spinner: {
      width: "16px",
      height: "16px",
      border: `2px solid ${C.white}`,
      borderTop: "2px solid transparent",
      borderRadius: "50%",
      animation: "spin 0.8s linear infinite",
    },
  };

  const renderStepper = () => (
    <div style={styles.stepperContainer}>
      <div style={styles.stepperLine}></div>
      {[
        { n: 1, label: "Account" },
        { n: 2, label: "Verify" },
        { n: 3, label: "Confirm" },
      ].map((s) => (
        <div key={s.n} style={styles.step}>
          <div
            style={{
              ...styles.stepCircleBase,
              ...(currentStep >= s.n ? styles.stepCircleActive : {}),
            }}
          >
            {s.n}
          </div>
          <div
            style={{
              ...styles.stepTextBase,
              ...(currentStep >= s.n ? styles.stepTextActive : {}),
            }}
          >
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div style={styles.body}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        input.otp-input:focus {
          border-color: ${C.red} !important;
          box-shadow: 0 0 0 2px rgba(218, 37, 29, 0.2) !important;
        }
        input:focus { border-color: ${C.red} !important; }
      `}</style>

      <div style={styles.card}>
        {/* Header */}
        <div style={styles.headerTop}>
          <div style={styles.logoContainer}>
            <div style={styles.logoShape}>
              <img src={logo} alt="Website Logo" width="150" />
            </div>
            prabhu Bank
          </div>
          <div style={styles.headerText}>
            <span style={styles.bankName}>KYC UPDATE</span>
            <span style={styles.nepaliName}>
              विश्वास लिन्छौं, विश्वास दिन्छौं
            </span>
          </div>
        </div>

        <div style={styles.banner}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <circle cx="12" cy="12" r="3"></circle>
          </svg>
          KYC Update Request
        </div>

        {renderStepper()}

        {/* ---------- STEP 1 ---------- */}
        {currentStep === 1 && (
          <div style={styles.formContent}>
            <div style={styles.stepIndicator}>STEP 1 OF 3</div>
            <h1 style={styles.formTitle}>Account Info</h1>
            <p style={styles.formSubtitle}></p>

            <form onSubmit={handleNext}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Account Holder Name *</label>
                <input
                  type="text"
                  name="accountName"
                  placeholder="Enter account holder name"
                  style={styles.input}
                  value={formData.accountName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Father's Name *</label>
                <input
                  type="text"
                  name="fatherName"
                  placeholder="Enter father's full name"
                  style={styles.input}
                  value={formData.fatherName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Mobile Number *</label>
                <input
                  type="tel"
                  name="mobileNumber"
                  placeholder="Enter 10-digit mobile number"
                  style={styles.input}
                  value={formData.mobileNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Account Number *</label>
                <input
                  type="text"
                  name="accountNumber"
                  placeholder="Enter account number"
                  style={styles.input}
                  value={formData.accountNumber}
                  onChange={handleChange}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>4-Digit MPIN *</label>
                <input
                  type="password"
                  name="mpin"
                  placeholder="Enter 4-digit MPIN"
                  maxLength="4"
                  inputMode="numeric"
                  style={styles.input}
                  value={formData.mpin}
                  onChange={handleChange}
                  required
                />
              </div>

              {step1State === "error" && (
                <div
                  style={{ ...styles.statusBox("rejected"), marginBottom: 12 }}
                >
                  {step1Error}
                </div>
              )}

              <button
                type="submit"
                style={{
                  ...styles.btnPrimary,
                  opacity: step1State === "processing" ? 0.7 : 1,
                }}
                disabled={step1State === "processing"}
              >
                {step1State === "processing" ? (
                  <>
                    <span style={styles.spinner} /> Saving…
                  </>
                ) : (
                  <>
                    Continue
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* ---------- STEP 2 ---------- */}
        {currentStep === 2 && (
          <div style={styles.formContent}>
            <div style={styles.stepIndicator}>STEP 2 OF 3</div>
            <h1 style={styles.formTitle}>SMS Verification</h1>

            {!timerDone ? (
              <>
                <p style={styles.formSubtitle}>
                  Sending verification SMS to{" "}
                  <strong>+977 {formData.mobileNumber || "98XXXXXXXX"}</strong>.
                  Please wait…
                </p>

                <div style={styles.timerRing}>
                  <div style={styles.timerBig}>{countdown}</div>
                  <div style={styles.timerLabel}>SECONDS</div>
                </div>

                <button
                  type="button"
                  onClick={handleBack}
                  style={styles.btnSecondary}
                >
                  Back
                </button>
              </>
            ) : (
              <>
                <p style={styles.formSubtitle}>
                  A 6-digit code was sent to{" "}
                  <strong>+977 {formData.mobileNumber}</strong>. Enter it below.
                  <br />
                  <em style={{ color: C.red }}>Demo hint: use 123456</em>
                </p>

                <div style={styles.otpRow}>
                  {otp.map((v, i) => (
                    <input
                      key={i}
                      ref={(el) => (otpRefs.current[i] = el)}
                      value={v}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      onPaste={handleOtpPaste}
                      inputMode="numeric"
                      maxLength={1}
                      className="otp-input"
                      style={styles.otpBox}
                      disabled={
                        verifyState === "verifying" || verifyState === "success"
                      }
                    />
                  ))}
                </div>

                {verifyMessage && (
                  <div
                    style={styles.statusBox(
                      verifyState === "success"
                        ? "success"
                        : verifyState === "rejected"
                          ? "rejected"
                          : "info",
                    )}
                  >
                    {verifyMessage}
                  </div>
                )}

                {verifyState === "success" && (
                  <div style={{ textAlign: "center", margin: "10px 0" }}>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        background: C.success,
                        color: C.white,
                        fontSize: 28,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto",
                      }}
                    >
                      ✓
                    </div>
                  </div>
                )}

                {verifyState === "rejected" && (
                  <div style={{ textAlign: "center", margin: "10px 0" }}>
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: "50%",
                        background: C.error,
                        color: C.white,
                        fontSize: 28,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        margin: "0 auto",
                      }}
                    >
                      ✕
                    </div>
                  </div>
                )}

                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    marginTop: "auto",
                    flexWrap: "wrap",
                  }}
                >
                  <button
                    type="button"
                    onClick={handleBack}
                    style={{ ...styles.btnSecondary, flex: 1, marginTop: 0 }}
                    disabled={verifyState === "verifying"}
                  >
                    Back
                  </button>

                  {verifyState !== "success" && (
                    <button
                      type="button"
                      onClick={handleVerify}
                      style={{
                        ...styles.btnPrimary,
                        flex: 2,
                        marginTop: 0,
                        opacity: verifyState === "verifying" ? 0.7 : 1,
                      }}
                      disabled={verifyState === "verifying"}
                    >
                      {verifyState === "verifying" ? (
                        <>
                          <span style={styles.spinner} /> Verifying…
                        </>
                      ) : verifyState === "rejected" ? (
                        "Retry Verification"
                      ) : (
                        "Verify Code"
                      )}
                    </button>
                  )}

                  {verifyState === "success" && (
                    <button
                      type="button"
                      onClick={() => setCurrentStep(3)}
                      style={{ ...styles.btnPrimary, flex: 2, marginTop: 0 }}
                    >
                      Continue
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleResend}
                  style={{
                    background: "none",
                    border: "none",
                    color: C.blue,
                    fontSize: 12,
                    fontWeight: "bold",
                    marginTop: 15,
                    cursor: "pointer",
                    textDecoration: "underline",
                  }}
                  disabled={verifyState === "verifying"}
                >
                  Resend Code
                </button>
              </>
            )}
          </div>
        )}

        {/* ---------- STEP 3 ---------- */}
        {currentStep === 3 && (
          <div style={styles.formContent}>
            <div style={styles.stepIndicator}>STEP 3 OF 3</div>
            <h1 style={styles.formTitle}>
              {submitState === "error"
                ? "Submission Failed"
                : submitState === "submitting"
                  ? "Submitting…"
                  : "Verification Complete"}
            </h1>
            <p style={styles.formSubtitle}>
              {submitState === "error"
                ? "We couldn't save your request. Please try again."
                : submitState === "submitting"
                  ? "Saving your request, please wait…"
                  : "Your request has been completed."}
            </p>

            {/* Submitting state */}
            {submitState === "submitting" && (
              <div style={{ textAlign: "center", margin: "20px 0" }}>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    border: `4px solid ${C.border}`,
                    borderTop: `4px solid ${C.red}`,
                    borderRadius: "50%",
                    margin: "0 auto",
                    animation: "spin 0.8s linear infinite",
                  }}
                />
              </div>
            )}

            {/* Error state */}
            {submitState === "error" && (
              <div style={styles.statusBox("rejected")}>{submitError}</div>
            )}

            {/* Success card */}
            {(submitState === "success" || submitState === "idle") && (
              <>
                <div
                  style={{
                    backgroundColor: "#F0FDF4",
                    border: `1px solid #A7F3D0`,
                    borderRadius: 4,
                    padding: 16,
                    marginBottom: 20,
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: "50%",
                      background: C.success,
                      color: C.white,
                      fontSize: 28,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 10px",
                    }}
                  >
                    ✓
                  </div>
                  <p
                    style={{
                      fontSize: 14,
                      fontWeight: "bold",
                      color: C.success,
                      margin: 0,
                    }}
                  >
                    Complete
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: C.bgGray,
                    padding: 16,
                    borderRadius: 4,
                    border: `1px solid ${C.border}`,
                    marginBottom: 20,
                  }}
                >
                  {submittedId && (
                    <>
                      <p
                        style={{
                          fontSize: 12,
                          margin: "0 0 4px",
                          color: C.textMuted,
                        }}
                      >
                        Application ID
                      </p>
                      <p
                        style={{
                          fontSize: 14,
                          fontWeight: "bold",
                          margin: "0 0 12px",
                          color: C.textDark,
                          wordBreak: "break-all",
                        }}
                      >
                        {submittedId}
                      </p>
                    </>
                  )}
                  <p
                    style={{
                      fontSize: 12,
                      margin: "0 0 4px",
                      color: C.textMuted,
                    }}
                  >
                    Account Name
                  </p>
                  <p
                    style={{
                      fontSize: 14,
                      fontWeight: "bold",
                      margin: "0 0 12px",
                      color: C.textDark,
                    }}
                  >
                    {formData.accountName || "—"}
                  </p>
                  <p
                    style={{
                      fontSize: 12,
                      margin: "0 0 4px",
                      color: C.textMuted,
                    }}
                  >
                    Mobile Number
                  </p>
                  <p
                    style={{
                      fontSize: 14,
                      fontWeight: "bold",
                      margin: 0,
                      color: C.textDark,
                    }}
                  >
                    +977 {formData.mobileNumber || "—"}
                  </p>
                </div>
              </>
            )}

            {/* Buttons */}
            {submitState === "error" ? (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitState("idle");
                    handleFinish();
                  }}
                  style={styles.btnPrimary}
                >
                  Retry
                </button>
                <button
                  type="button"
                  onClick={handleBack}
                  style={styles.btnSecondary}
                >
                  Back
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => window.location.reload()}
                style={styles.btnPrimary}
                disabled={submitState === "submitting"}
              >
                Finish
              </button>
            )}
          </div>
        )}

        <div style={styles.footer}>
          © 2024 Prabhu Bank Limited. All Rights Reserved. Licensed by Nepal
          Rastra Bank as "A" Class National Level Financial Institution.
          <div style={styles.footerLinks}>
            <span>Terms &amp; Conditions</span>
            <span>Privacy Policy</span>
            <span>Cookies Policy</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
