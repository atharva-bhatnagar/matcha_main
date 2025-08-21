import React from 'react'
import './userTypes.css'

const UserTypes = () => {
  return (
    <div className='usertype-sec'>
      <div className="usertype-subsec">
        <div className="ut-textcont">
          <img src="bluestar.png" alt="star" className="ut-star" />
          <p className="ut-text1">
          What We Offer
          </p>
          <p className="ut-text2">
          OMRUlancer Offers two types of user, Freelancers and bounty providers. Bounty providers list gigs/bounties and freelancer apply for them. 
          </p>
        </div>
        <div className="ut-imgcont">
          <img src="usert1.png" alt="freelancer" className='ut-card1' />
          <img src="usert2.png" alt="bounty provider" className='ut-card2' />
        </div>
      </div>
    </div>
  )
}

export default UserTypes