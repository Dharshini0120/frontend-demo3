import { gql } from '@apollo/client';

export const SIGNIN_MUTATION = gql`
  mutation SignIn($input: SignInInput!) {
    signIn(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const SIGNUP_MUTATION = gql`
  mutation SignUp($input: SignUpInput!) {
    signUp(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const VERIFY_OTP_MUTATION = gql`
  mutation VerifyOtp($input: VerifyOtpInput!) {
    verifyOtp(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const VERIFY_SIGN_OTP_MUTATION = gql`
  mutation VerifyOtpForSignIn($input: VerifyOtpInput!) {
    verifyOtpForSignIn(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const ADMIN_SET_PASSWORD_MUTATION = gql`
  mutation AdminSetPassword($input: SetPasswordInput!) {
    adminsetPassword(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const SET_PASSWORD_MUTATION = gql`
  mutation SetPassword($input: SetPasswordInput!) {
    setPassword(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const FORGOT_PASSWORD_MUTATION = gql`
  mutation ForgotPassword($input: ForgotPasswordInput!) {
    forgotPassword(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const ADMIN_FORGOT_PASSWORD_MUTATION = gql`
  mutation AdminForgotPassword($input: ForgotPasswordInput!) {
    adminforgotPassword(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const RESEND_OTP_MUTATION = gql`
  mutation ResendOtp($input: ResendOtpInput!) {
    resendOtp(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const ADMIN_RESEND_OTP_MUTATION = gql`
  mutation AdminResendOtp($input: ResendOtpInput!) {
    adminresendOtp(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const LOGOUT_MUTATION = gql`
  mutation Logout {
    logout {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const ADMIN_SIGNIN_MUTATION = gql`
  mutation AdminSignIn($input: SignInInput!) {
    adminSignIn(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;

export const ADMIN_VERIFY_SIGNIN_OTP_MUTATION = gql`
  mutation AdminVerifyOtpForSignIn($input: VerifyOtpInput!) {
    adminverifyOtpForSignIn(input: $input) {
      status
      message
      statusCode
      data
      error
    }
  }
`;