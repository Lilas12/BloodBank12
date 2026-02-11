/* eslint-disable react/prop-types */
import React, { useState } from "react";
import styled, { createGlobalStyle, keyframes } from "styled-components";
import {
  FaTint, // Ändrad till blod-ikon
  FaEnvelope,
  FaLock,
  FaArrowLeft,
  FaCircleNotch,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";

// FIREBASE
import { auth } from "../../firebase";
import {
  signInWithEmailAndPassword,
  setPersistence,
  browserSessionPersistence,
} from "firebase/auth";

const theme = {
  colors: {
    teal: "#ff4d4d", // Ändrad till röd nyans för blodbank
    green: "#b30000", // Mörkröd
    red: "#f44336",
    navy: "#1a237e",
    bg: "#05071a",
    glass: "rgba(255, 255, 255, 0.05)",
    inputBg: "rgba(255, 255, 255, 0.08)",
    border: "rgba(255, 255, 255, 0.12)",
  },
};

const spin = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

const GlobalStyles = createGlobalStyle`
  body {
    margin: 0; padding: 0;
    background: ${theme.colors.bg};
    font-family: 'Cairo', sans-serif;
  }
`;

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(
    circle at 0% 0%,
    #2a0505 0%,
    #05071a 50%,
    #0d1231 100%
  );
  direction: rtl;
  padding: 20px;
`;

const LoginBox = styled(motion.div)`
  background: ${theme.colors.glass};
  backdrop-filter: blur(25px);
  border: 1px solid ${theme.colors.border};
  border-radius: 35px;
  width: 100%;
  max-width: 440px;
  padding: 45px;
  box-shadow: 0 40px 100px rgba(0, 0, 0, 0.5);
`;

const InputField = styled.div`
  position: relative;
  margin-bottom: 22px;
`;

const Label = styled.label`
  display: block;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.9rem;
  margin-bottom: 10px;
  margin-right: 5px;
`;

const Input = styled.input`
  width: 100%;
  padding: 15px 48px 15px 45px;
  background: ${theme.colors.inputBg};
  border: 2px solid
    ${(props) => (props.$error ? theme.colors.red : "transparent")};
  border-radius: 16px;
  color: white;
  font-size: 1rem;
  box-sizing: border-box;
  font-family: "Cairo", sans-serif;
  transition: all 0.3s ease;
  &:focus {
    outline: none;
    border-color: ${theme.colors.teal};
    background: rgba(255, 255, 255, 0.12);
  }
`;

const IconPos = styled.div`
  position: absolute;
  right: 18px;
  top: 45px;
  color: ${(props) =>
    props.$active ? theme.colors.teal : "rgba(255, 255, 255, 0.3)"};
`;

const PasswordToggle = styled.div`
  position: absolute;
  left: 18px;
  top: 45px;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  display: flex;
  align-items: center;
  height: 24px;
  &:hover {
    color: white;
  }
`;

const SubmitBtn = styled(motion.button)`
  width: 100%;
  padding: 18px;
  border-radius: 18px;
  border: none;
  background: linear-gradient(
    135deg,
    ${theme.colors.teal} 0%,
    ${theme.colors.green} 100%
  );
  color: white;
  font-weight: 800;
  font-size: 1.1rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  font-family: "Cairo", sans-serif;
  &:disabled {
    opacity: 0.5;
  }
`;

const StatusBox = styled(motion.div)`
  padding: 12px;
  border-radius: 12px;
  margin-bottom: 20px;
  text-align: center;
  font-size: 0.9rem;
  background: rgba(244, 67, 54, 0.1);
  color: #e57373;
  border: 1px solid #f44336;
`;

const Loader = styled(FaCircleNotch)`
  animation: ${spin} 1s linear infinite;
`;

function Login({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();
  const watched = watch();

  const onSubmit = async (data) => {
    setLoading(true);
    setError("");
    try {
      await setPersistence(auth, browserSessionPersistence);
      const cred = await signInWithEmailAndPassword(
        auth,
        data.email,
        data.password,
      );
      // Skicka användarinfo till App.js
      onLogin({
        uid: cred.user.uid,
        email: cred.user.email,
        name: cred.user.displayName || "المشرف",
      });
    } catch (error) {
      setError("البريد الإلكتروني أو كلمة المرور غير صحيحة");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <GlobalStyles />
      <AnimatePresence>
        <LoginBox
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <header style={{ textAlign: "center", marginBottom: "35px" }}>
            <FaTint size={60} color={theme.colors.teal} />
            <h2 style={{ color: "white", marginTop: "15px" }}>
              نظام إدارة بنك الدم
            </h2>
            <p style={{ color: "rgba(255,255,255,0.4)" }}>
              سجل الدخول لإدارة المخزون والمتبرعين
            </p>
          </header>

          <form onSubmit={handleSubmit(onSubmit)}>
            {error && <StatusBox>{error}</StatusBox>}

            <InputField>
              <Label>البريد الإلكتروني للمسؤول</Label>
              <Input
                type="email"
                placeholder="admin@bloodbank.com"
                $error={!!errors.email}
                {...register("email", { required: true })}
              />
              <IconPos $active={watched.email?.length > 0}>
                <FaEnvelope />
              </IconPos>
            </InputField>

            <InputField>
              <Label>كلمة المرور</Label>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                $error={!!errors.password}
                {...register("password", { required: true })}
              />
              <IconPos $active={watched.password?.length > 0}>
                <FaLock />
              </IconPos>
              <PasswordToggle onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </PasswordToggle>
            </InputField>

            <SubmitBtn
              type="submit"
              disabled={loading}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <Loader />
              ) : (
                <>
                  <span>دخول النظام</span>
                  <FaArrowLeft />
                </>
              )}
            </SubmitBtn>
          </form>
        </LoginBox>
      </AnimatePresence>
    </Container>
  );
}

export default Login;
