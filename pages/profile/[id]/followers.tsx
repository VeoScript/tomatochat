import type { NextPage } from 'next'
import React from 'react'
import Head from 'next/head'
import Router from 'next/router'
import { useRouter } from 'next/router'
import MainLayout from '../../../layouts/Main'
import Profile from '../../../layouts/Panels/Profile'
import LoadingPage from '../../../layouts/Loading'
import ErrorPage from '../../../layouts/Error'
import { useSession } from '../../../lib/auth-client'
import { useGetUser, useGetProfile } from '../../../lib/ReactQuery'
const FollowersPage: NextPage = () => {
  const router = useRouter()

  const { data: session, status } = useSession()

  const email = session ? session.user?.email : ''
  const userId = typeof router.query.id === 'string' ? router.query.id : ''

  const { data: user, isLoading: userLoading, isError: userError } = useGetUser(email as string)
  const { data: profile, isLoading: profileLoading, isError: profileError } = useGetProfile(userId as string)

  if (status === 'unauthenticated') {
    Router.replace('/login')
    return (
      <LoadingPage />
    )
  }

  if (!router.isReady || status === 'loading' || userLoading || profileLoading || !user || !profile) {
    return (
      <LoadingPage />
    )
  }

  if (userError || profileError) {
    return (
      <ErrorPage
        errorType={'Error'}
        errorMessage={'Failed to fetch some data. Try to reload the page.'}
      />
    )
  }

  return (
    <React.Fragment>
      <Head>
        <title>{ profile.name }</title>
      </Head>
      <MainLayout user={user}>
        <Profile
          user={user}
          profile={profile}
        />
      </MainLayout>
    </React.Fragment>
  )
}

export default FollowersPage
