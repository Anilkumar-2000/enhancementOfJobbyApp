import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const locationsList = [
  {
    locationId: 'HYDERABAD',
    location: 'Hyderabad',
  },
  {
    locationId: 'BANGLORE',
    location: 'Bangalore',
  },
  {
    locationId: 'CHENNAI',
    location: 'Chennai',
  },
  {
    locationId: 'DELHI',
    location: 'Delhi',
  },
  {
    locationId: 'MUMBAI',
    location: 'Mumbai',
  },
]

const FilterGroups = props => {
  const renderSalaryRangesList = () => (
    <ul className="salary-range-list-container">
      {salaryRangesList.map(each => {
        const clickToSelectSalary = () => {
          const {onClickToSelectSalary} = props
          onClickToSelectSalary(each.salaryRangeId)
        }

        return (
          <li key={each.label} onClick={clickToSelectSalary}>
            <input
              type="radio"
              name="option"
              id={each.salaryRangeId}
              value={each.salaryRangeId}
              className="salary-input-option"
            />
            <label htmlFor={each.salaryRangeId}>{each.label}</label>
          </li>
        )
      })}
    </ul>
  )

  const renderEmpTypeList = () => (
    <ul className="salary-range-list-container">
      {employmentTypesList.map(each => {
        const clickToSelectEmpType = () => {
          const {onClickToSelectEmpType} = props
          onClickToSelectEmpType(each.employmentTypeId)
        }

        return (
          <li key={each.label} onClick={clickToSelectEmpType}>
            <input
              type="checkbox"
              id={each.employmentTypeId}
              value={each.employmentTypeId}
              className="checkbox-input-option"
            />
            <label htmlFor={each.employmentTypeId}>{each.label}</label>
          </li>
        )
      })}
    </ul>
  )
  const renderLocationsList = () => (
    <ul className="salary-range-list-container">
      {locationsList.map(each => {
        const {onClickToSelectLocation} = props
        const clickToSelectLocation = () =>
          onClickToSelectLocation(each.locationId)
        return (
          <li key={each.locationId}>
            <input
              type="checkbox"
              id={each.locationId}
              value={each.location}
              className="checkbox-input-option"
              onChange={clickToSelectLocation}
            />
            <label htmlFor={each.locationId}>{each.location}</label>
          </li>
        )
      })}
    </ul>
  )

  return (
    <>
      <hr className="hr-line" />
      <h1 className="filters-title">Type of Employment</h1>
      {renderEmpTypeList()}
      <hr className="hr-line" />
      <h1 className="filters-title">Salary Range</h1>
      {renderSalaryRangesList()}
      <hr className="hr-line" />
      <h1 className="filters-title">Locations</h1>
      {renderLocationsList()}
    </>
  )
}

export default FilterGroups
