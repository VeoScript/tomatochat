import type { NextPage } from 'next'
import React from 'react'
import Head from 'next/head'
import Router from 'next/router'
import { useRouter } from 'next/router'
import MainLayout from '../../layouts/Main'
import Chats from '../../layouts/Panels/Chats'
import LoadingPage from '../../layouts/Loading'
import ErrorPage from '../../layouts/Error'
import { useSession } from '../../lib/auth-client'
import { useGetUser } from '../../lib/ReactQuery'
const RoomSlug: NextPage = () => {
  const router = useRouter()
  const roomSlug = typeof router.query.slug === 'string' ? router.query.slug : ''

  const { data: session, status } = useSession()

  const email = session ? session.user?.email : ''

  const { data: user, isLoading, isError } = useGetUser(email as string)

  if (!router.isReady || !roomSlug || status === 'loading' || isLoading || !user) {
    return (
      <LoadingPage />
    )
  }

  if (isError) {
    return (
      <ErrorPage
        errorType={'Error'}
        errorMessage={'Failed to fetch some data. Try to reload the page.'}
      />
    )
  }

  if (status === 'unauthenticated') {
    Router.replace('/login')
    return (
      <LoadingPage />
    )
  }

  return (
    <React.Fragment>
      <Head>
        <title>TomatoChat - {roomSlug}</title>
      </Head>
      <MainLayout user={user}>
        <Chats user={user} room={{ slug: roomSlug }} />
      </MainLayout>
    </React.Fragment>
  )
}

export default RoomSlug
