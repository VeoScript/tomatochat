import React from 'react'
import Image from 'next/image'

interface IProps {
  src: string
}

const Profile: React.FC<IProps> = ({ src }) => {
  return (
    <Image
      src={src}
      width={30}
      height={30}
      className="block w-[30px] h-[30px] shrink-0 rounded-full object-cover bg-white dark:bg-[#161818]"
      layout="intrinsic"
      quality={100}
      alt="Profile"
    />
  )
}

export default Profile
