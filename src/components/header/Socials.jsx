import React from 'react'
import {AiOutlineLinkedin} from "react-icons/ai"
import {AiOutlineGithub} from "react-icons/ai"
import {AiOutlineDribbble} from "react-icons/ai"

function Socials() {
  return (
    <div className='socials'>
        <a href="https://linkedin.com" target="_blank"><AiOutlineLinkedin /></a>
        <a href="https://github.com" target="_blank"><AiOutlineGithub /></a>
        <a href="https://dribbble.com" target="_blank"><AiOutlineDribbble /></a>
    </div>
  )
}

export default Socials