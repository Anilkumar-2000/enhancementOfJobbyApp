import './index.css'
import {Link} from 'react-router-dom'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsFillBriefcaseFill} from 'react-icons/bs'

const JobCard = props => {
  const {jobCardDetails} = props
  const {
    title,
    rating,
    location,
    employmentType,
    packagePerAnnum,
    jobDescription,
    companyLogoUrl,
    id,
  } = jobCardDetails

  return (
    <Link className="link-item" to={`/jobs/${id}`}>
      <li className="job-card-container">
        <div className="job-card-desktop-view">
          <div className="logo-and-title-container">
            <img className="company-logo" alt="company logo" src={companyLogoUrl} />
            <div className="title-and-rating-container">
              <h1 className="title">{title}</h1>
              <div className="rating-icon-and-rating-container">
                <FaStar className="rating-star-icon" />

                <p className="rating">{rating}</p>
              </div>
            </div>
          </div>
          <div className="location-emp-type-and-package-container">
            <div className="location-container">
              <MdLocationOn className="location-icon" />
              <p className="location-text">{location}</p>
            </div>
            <div className="location-container">
              <BsFillBriefcaseFill className="location-icon" />
              <p className="location-text">{employmentType}</p>
            </div>
            <div className="location-container">
              <p className="location-text">{packagePerAnnum}</p>
            </div>
          </div>
          <hr />
          <h1 className="description-title">Description</h1>
          <p className="description-text">{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}

export default JobCard
