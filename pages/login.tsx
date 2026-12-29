import type { NextPage, GetServerSideProps, GetServerSidePropsContext } from 'next'
import { Fragment, useEffect, useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import StaticLayout from '../layouts/Static'
import LoadingPage from '../layouts/Loading'
import AuthenticationError from '../components/AuthenticationError'
import { useRouter } from 'next/router'
import { signIn, useSession } from '../lib/auth-client'
import { getProviders, getSession } from '../lib/auth-server'
import { FcGoogle } from 'react-icons/fc'
import { errors } from '../utils/AuthCustomErrors'

type Providers = Awaited<ReturnType<typeof getProviders>>

interface IProps {
  providers: Providers
}

const Login: NextPage<IProps> = ({ providers }) => {

  const { status } = useSession()
  const router = useRouter()
  const { error } = router.query
  const [isSigningIn, setIsSigningIn] = useState(false)

  useEffect(() => {
    if (status === 'authenticated') {
      void router.replace('/')
    }
  }, [router, status])

  const handleSignIn = async (providerId: string) => {
    if (isSigningIn) return

    setIsSigningIn(true)

    try {
      const result = await signIn(providerId)

      if (result.error) {
        setIsSigningIn(false)
      }
    } catch {
      setIsSigningIn(false)
    }
  }

  if (status === 'loading') {
    return (
      <LoadingPage />
    )
  }

  return (
    <Fragment>
      <Head>
        <title>TomatoChat (Login)</title>
      </Head>
      <StaticLayout>
        {error && (
          <AuthenticationError error={error} errors={errors} />
        )}
        <div className="flex flex-col w-full space-y-2">
          {Object.values(providers).map((provider) => (
            <div className="flex justify-center w-full" key={provider.name}>
              <button
                type="button"
                disabled={isSigningIn}
                aria-busy={isSigningIn}
                className="flex items-center justify-center space-x-5 p-4 rounded-md w-[21rem] text-black bg-white dark:bg-white transition ease-in-out hover:bg-opacity-80 dark:hover:bg-opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
                onClick={() => handleSignIn(provider.id)}
              >
                {isSigningIn ? (
                  <span
                    className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-tomato-orange"
                    aria-hidden="true"
                  />
                ) : provider.name === 'Google' ? (
                  <FcGoogle className="w-5 h-5" />
                ) : null}
                <p className="font-light text-sm text-center">
                  {isSigningIn ? 'Connecting to Google...' : `Continue with ${provider.name}`}
                </p>
              </button>
            </div>
          ))}
          <div className="flex flex-col items-center justify-center w-full pt-3">
            <p className="font-light text-[11px] text-zinc-800 dark:text-white text-center">
              By using TomatoChat you agree to its&nbsp;
              <Link href="/" className="text-tomato-orange hover:underline">
                Terms of Service
              </Link>
              &nbsp;and&nbsp;
              <Link href="/" className="text-tomato-orange hover:underline">
                Privacy Policy
              </Link>
            </p>
            <p className="font-light text-zinc-800 dark:text-zinc-100 text-[11px]">&copy; 2022 TomatoChat. All rights reserved.</p>
          </div>
        </div>
      </StaticLayout>
    </Fragment>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx: GetServerSidePropsContext) => {
  const providers = await getProviders()
  const session = await getSession(ctx.req)

  if (session) {
    return {
      redirect: {
        destination: '/',
        permanent: false
      }
    }
  }

  return {
    props: {
      providers
    }
  }
}

export default Login
