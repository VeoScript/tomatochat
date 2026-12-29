export const errors = {
  Signin: 'Try signing with a different account.',
  OAuthSignin: 'OAuthSignin',
  OAuthCallback: 'Outgoing request timed out, try to refresh the page.',
  OAuthCreateAccount: 'OAuthCreateAccount',
  EmailCreateAccount: 'EmailCreateAccount',
  Callback: 'Try signing with a different account.',
  OAuthAccountNotLinked:
    'To confirm your identity, sign in with the same account you used originally.',
  EmailSignin: 'Check your email address.',
  CredentialsSignin: 'Sign in failed. Check the details you provided are correct.',
  default: 'Unable to sign in.'
} as const
