import {Component} from 'react'
import Cookies from 'js-cookie'
import {FaStar} from 'react-icons/fa'
import {MdLocationOn} from 'react-icons/md'
import {BsFillBriefcaseFill} from 'react-icons/bs'
import {FiExternalLink} from 'react-icons/fi'
import Loader from 'react-loader-spinner'
import Header from '../Header'

import './index.css'

const apiConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class JobDetails extends Component {
  state = {
    jobDetailsData: {},
    skillsList: [],
    similarJobsList: [],
    lifeAtCompany: {},
    apiStatus: apiConstants.initial,
  }

  componentDidMount() {
    this.getJobDetailsData()
  }

  getJobDetailsData = async () => {
    this.setState({apiStatus: apiConstants.inProgress})
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {params} = match
    const {id} = params
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }

    const response = await fetch(apiUrl, options)
    const data = await response.json()
    console.log(data)

    if (response.ok === true) {
      const formattedData = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        jobDescription: data.job_details.job_description,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
        title: data.job_details.title,
        description: data.job_details.life_at_company.description,
        imageUrl: data.job_details.life_at_company.image_url,
      }

      const formattedSimilarJobsData = data.similar_jobs.map(each => ({
        companyLogoUrl: each.company_logo_url,
        employmentType: each.employment_type,
        jobDescription: each.job_description,
        location: each.location,
        title: each.title,
        rating: each.rating,
        id: each.id,
      }))

      const formattedSkillsData = data.job_details.skills.map(each => ({
        name: each.name,
        imageUrl: each.image_url,
      }))

      const formattedLifeAtCompany = {
        description: data.job_details.life_at_company.description,
        imageUrl: data.job_details.life_at_company.image_url,
      }

      this.setState({
        jobDetailsData: formattedData,
        skillsList: formattedSkillsData,
        similarJobsList: formattedSimilarJobsData,
        lifeAtCompany: formattedLifeAtCompany,
        apiStatus: apiConstants.success,
      })
    } else {
      this.setState({apiStatus: apiConstants.failure})
    }
  }

  renderSuccessView = () => {
    const {jobDetailsData, skillsList, similarJobsList, lifeAtCompany} =
      this.state

    const {
      title,
      rating,
      location,
      employmentType,
      packagePerAnnum,
      jobDescription,
      companyLogoUrl,
      companyWebsiteUrl,
    } = jobDetailsData

    const {description, imageUrl} = lifeAtCompany
    return (
      <>
        <div className="job-details-view-container">
          <div className="logo-and-title-container">
            <img
              className="company-logo"
              alt="job details company logo"
              src={companyLogoUrl}
            />
            <div className="title-and-rating-container">
              <h1 className="title">{title}</h1>
              <div className="rating-icon-and-rating-container">
                <FaStar className="rating-star-icon" />
                <p className="rating">{rating}</p>
              </div>
            </div>
          </div>
          <hr />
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
          <div className="description-title-and-visit-url">
            <h1 className="description-title">Description</h1>
            <div className="link-container">
              <a href={companyWebsiteUrl} target="_" className="visit-text">
                Visit
              </a>
              <FiExternalLink className="url-link-style" />
            </div>
          </div>
          <p className="description-text">{jobDescription}</p>
          <h1 className="skills-heading">Skills</h1>
          <ul className="skills-list-container">
            {skillsList.map(each => (
              <li key={each.name} className="skill-item-container">
                <img
                  className="skill-image"
                  alt={`${each.name}`}
                  src={each.imageUrl}
                />
                <p className="skill-name">{each.name}</p>
              </li>
            ))}
          </ul>
          <h1 className="life-at-company-heading">Life at Company</h1>
          <div className="life-at-company-description-and-image-container">
            <p className="life-at-company-description">{description}</p>
            <img
              alt="life at company"
              className="life-at-company-img"
              src={imageUrl}
            />
          </div>
        </div>

        <div className="similar-jobs-container">
          <h1 className="similar-jobs-heading">Similar Jobs</h1>
          <ul className="similar-jobs-list-container">
            {similarJobsList.map(each => (
              <li className="similar-job-item" key={each.id}>
                <div className="logo-and-title-container">
                  <img
                    alt="similar job company logo"
                    className="company-logo"
                    src={each.companyLogoUrl}
                  />
                  <div className="title-and-rating-container">
                    <h1 className="title">{each.title}</h1>
                    <div className="rating-icon-and-rating-container">
                      <FaStar className="rating-star-icon" />
                      <p className="rating">{each.rating}</p>
                    </div>
                  </div>
                </div>
                <h1 className="similar-description-title">Description</h1>
                <p className="similar-description-text">
                  {each.jobDescription}
                </p>
                <div className="similar-location-emp-type-and-package-container">
                  <div className="similar-location-container">
                    <MdLocationOn className="location-icon" />
                    <p className="similar-location-text">{each.location}</p>
                  </div>
                  <div className="similar-location-container">
                    <BsFillBriefcaseFill className="location-icon" />
                    <p className="similar-location-text">
                      {each.employmentType}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </>
    )
  }

  renderLoaderView = () => (
    <div data-testid="loader" className="loader-container">
      <Loader type="ThreeDots" height={60} width={60} color="#4f46e5" />
    </div>
  )

  renderFailureView = () => (
    <div className="failureView-container">
      <img
        alt="failure view"
        className="failureView-image"
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-description">
        We cannot seem to find the page you are looking for.
      </p>
      <button
        className="profile-retry-button"
        onClick={this.getJobDetailsData}
        type="button"
      >
        Retry
      </button>
    </div>
  )

  renderApiConstants = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiConstants.success:
        return this.renderSuccessView()
      case apiConstants.failure:
        return this.renderFailureView()
      case apiConstants.inProgress:
        return this.renderLoaderView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="job-details-main-container">
          {this.renderApiConstants()}
        </div>
      </>
    )
  }
}

export default JobDetails
