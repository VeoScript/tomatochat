import type { NextPage } from 'next'
import React from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import SEO from '../../../../components/SEO'
import MainLayout from '../../../../layouts/Main'
import PostURL from '../../../../layouts/Panels/PostURL'
import ErrorPage from '../../../../layouts/Error'
import LoadingPage from '../../../../layouts/Loading'
import { useSession } from '../../../../lib/auth-client'
import { useGetUser, useGetProfile, useGetUserPost } from '../../../../lib/ReactQuery'
const PostID: NextPage = () => {
  const router = useRouter()
  const postId = typeof router.query.postId === 'string' ? router.query.postId : ''

  const { data: session } = useSession()

  const email = session ? session.user?.email : ''
  const { data: specificPost, isError: specificPostError } = useGetUserPost(postId)
  const userId = specificPost?.userId ?? ''

  const { data: user, isError: userError } = useGetUser(email as string)
  const { data: profile, isError: profileError } = useGetProfile(userId)

  if (userError || profileError || specificPostError) {
    return (
      <ErrorPage
        errorType={'Error'}
        errorMessage={'Failed to fetch some data. Try to reload the page.'}
      />
    )
  }

  if (!router.isReady || !postId || !specificPost || !user || !profile) {
    return <LoadingPage />
  }
  
  return (
    <React.Fragment>
      <Head>
        <title>{ profile ? `Post of ${profile?.name}` : 'Loading...' }</title>
        {specificPost && <SEO
          title={`Post of ${specificPost.user.name}' in TomatoChat.`}
          description={specificPost.description}
          image={specificPost.stories.length > 0 ? specificPost.stories[0].image : null}
          url={`${process.env.VERCEL_BASE_URL}/profile/${specificPost.userId}/post/${specificPost.id}`}
        />}
      </Head>
      <MainLayout user={user}>
        {specificPost && (
          <PostURL
            user={user}
            post={specificPost}
          />
        )}
      </MainLayout>
    </React.Fragment>
  )
}

export default PostID
