// Write your code here
import './index.css'

const AppointmentItem = props => {
  const {appointmentDetails, toggleStar} = props
  const {id, title, date, isStarred} = appointmentDetails

  const starImgUrl = isStarred
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const onClickStar = () => {
    toggleStar(id)
  }

  return (
    <li className="appointment-item">
      <div className="appointment-details">
        <p className="title">{title}</p>
        <p className="date">{date}</p>
      </div>
      <button
        type="button"
        data-testid="star"
        className="star-btn"
        onClick={onClickStar}
      >
        <img src={starImgUrl} alt="star" className="star-img" />
      </button>
    </li>
  )
}

export default AppointmentItem
