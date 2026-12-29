import React from 'react'
import { RiImageLine } from 'react-icons/ri'

interface IProps {
  handleAddImage: any
  disabled?: boolean
}

const ChatUpload: React.FC<IProps> = ({ handleAddImage, disabled = false }) => {

  return (
    <React.Fragment>
      <label
        title="Media"
        htmlFor="uploadChatMultiple"
        className={`${disabled ? 'mt-2 cursor-not-allowed opacity-40' : 'mt-2 cursor-pointer text-tomato-orange transition ease-in-out duration-200 transform hover:scale-95'}`}
      >
        <RiImageLine className="w-6 h-6" />
      </label>
      <input
        type="file"
        id="uploadChatMultiple"
        className="hidden"
        onChange={handleAddImage}
        disabled={disabled}
        accept=".jpg, .png, .jpeg, .jfif"
        multiple
      />
    </React.Fragment>
  )
}

export default ChatUpload
