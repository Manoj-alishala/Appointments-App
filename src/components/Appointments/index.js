import {Component} from 'react'
import {format} from 'date-fns'
import {v4 as uuidv4} from 'uuid'

import AppointmentItem from '../AppointmentItem'

import './index.css'

class Appointments extends Component {
  state = {
    title: '',
    date: '',
    appointmentsList: [],
    isStarredFilterActive: false,
  }

  onChangeTitle = event => {
    this.setState({title: event.target.value})
  }

  onChangeDate = event => {
    this.setState({date: event.target.value})
  }

  onAddAppointment = event => {
    event.preventDefault()
    const {title, date} = this.state

    if (title === '' || date === '') {
      return
    }

    const formattedDate = format(new Date(date), 'dd MMMM yyyy, EEEE')

    const newAppointment = {
      id: uuidv4(),
      title,
      date: formattedDate,
      isStarred: false,
    }

    this.setState(prevState => ({
      appointmentsList: [...prevState.appointmentsList, newAppointment],
      title: '',
      date: '',
    }))
  }

  toggleStar = id => {
    this.setState(prevState => ({
      appointmentsList: prevState.appointmentsList.map(each =>
        each.id === id ? {...each, isStarred: !each.isStarred} : each,
      ),
    }))
  }

  toggleStarredFilter = () => {
    this.setState(prevState => ({
      isStarredFilterActive: !prevState.isStarredFilterActive,
    }))
  }

  getFilteredAppointments = () => {
    const {appointmentsList, isStarredFilterActive} = this.state
    if (isStarredFilterActive) {
      return appointmentsList.filter(each => each.isStarred)
    }
    return appointmentsList
  }

  render() {
    const {title, date, isStarredFilterActive} = this.state
    const filteredAppointments = this.getFilteredAppointments()

    const starButtonClass = isStarredFilterActive
      ? 'filter-btn active'
      : 'filter-btn'

    return (
      <div className="app-container">
        <div className="appointments-container">
          <div className="add-appointment-section">
            <form className="form" onSubmit={this.onAddAppointment}>
              <h1 className="heading">Add Appointment</h1>
              <label htmlFor="title">TITLE</label>
              <input
                id="title"
                type="text"
                className="input"
                value={title}
                onChange={this.onChangeTitle}
                placeholder="Title"
              />
              <label htmlFor="date">DATE</label>
              <input
                id="date"
                type="date"
                className="input"
                value={date}
                onChange={this.onChangeDate}
              />
              <button type="submit" className="add-btn">
                Add
              </button>
            </form>
            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              className="appointments-img"
            />
          </div>
          <hr />
          <div className="appointments-header">
            <h1 className="heading">Appointments</h1>
            <button
              type="button"
              className={starButtonClass}
              onClick={this.toggleStarredFilter}
            >
              Starred
            </button>
          </div>
          <ul className="appointments-list">
            {filteredAppointments.map(each => (
              <AppointmentItem
                key={each.id}
                appointmentDetails={each}
                toggleStar={this.toggleStar}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments
