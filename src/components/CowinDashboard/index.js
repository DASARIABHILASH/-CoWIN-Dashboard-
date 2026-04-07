// Write your code here
import {Component} from 'react'

import './index.css'

import Loader from 'react-loader-spinner'
import VaccinationByAge from '../VaccinationByAge'
import VaccinationByGender from '../VaccinationByGender'
import VaccinationCoverage from '../VaccinationCoverage'

const constant = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  fail: 'FAIL',
  process: 'PROCESS',
}
class CowinDashboard extends Component {
  state = {api: constant.initial, list: {}}

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    this.setState({api: constant.process})
    const {list} = this.state

    const url = 'https://apis.ccbp.in/covid-vaccination-data'
    const response = await fetch(url)
    if (response.ok) {
      const data = await response.json()
      const newobj = {
        last7DaysVaccination: data.last_7_days_vaccination.map(each => ({
          vaccineDate: each.vaccine_date,
          dose1: each.dose_1,
          dose2: each.dose_2,
        })),
        vaccinationByAge: data.vaccination_by_age.map(each => ({
          age: each.age,
          count: each.count,
        })),
        vaccinationByGender: data.vaccination_by_gender.map(each => ({
          count: each.count,
          gender: each.gender,
        })),
      }
      this.setState({list: newobj, api: constant.success})
      console.log(data)
    } else {
      this.setState({api: constant.fail})
    }
  }

  success = () => {
    const {list} = this.state
    return (
      <>
        <VaccinationCoverage data={list.last7DaysVaccination} />
        <VaccinationByAge data={list.vaccinationByAge} />
        <VaccinationByGender data={list.vaccinationByGender} />
      </>
    )
  }

  fail = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/api-failure-view.png"
        alt="failure view"
        className="logo1"
      />
      <h1>Something went wrong</h1>
    </div>
  )

  process = () => (
    <div className="loading" data-testid="loader">
      <Loader color="#ffffff" height={80} type="ThreeDots" width={80} />
    </div>
  )

  switch = () => {
    const {api} = this.state
    switch (api) {
      case constant.success:
        return this.success()
      case constant.fail:
        return this.fail()
      case constant.process:
        return this.process()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="div1">
        <div className="div2">
          <img
            src="https://assets.ccbp.in/frontend/react-js/cowin-logo.png"
            className="logo1"
            alt="website logo"
          />
          <p className="p1">co-WIN</p>
        </div>
        <h1 className="h1">CoWIN Vaccination in India </h1>
        {this.switch()}
      </div>
    )
  }
}
export default CowinDashboard
/* 
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Legend,
  ResponsiveContainer,
} from "recharts"

const data = [
  {
    group_name: "Group A",
    boys: 200,
    girls: 400,
  },
  {
    group_name: "Group B",
    boys: 3000,
    girls: 500,
  },
  {
    group_name: "Group C",
    boys: 1000,
    girls: 1500,
  },
  {
    group_name: "Group D",
    boys: 700,
    girls: 1200,
  },
]

const App = () => {
  const DataFormatter = (number) => {
    if (number > 1000) {
      return `${(number / 1000).toString()}k`
    }
    return number.toString()
  }

  return (
    <ResponsiveContainer width="100%" height={500}>
      <BarChart
        data={data}
        margin={{
          top: 5,
        }}
      >
        <XAxis
          dataKey="group_name"
          tick={{
            stroke: "gray",
            strokeWidth: 1,
          }}
        />
        <YAxis
          tickFormatter={DataFormatter}
          tick={{
            stroke: "gray",
            strokeWidth: 0,
          }}
        />
        <Legend
          wrapperStyle={{
            padding: 30,
          }}
        />
        <Bar dataKey="boys" name="Boys" fill="#1f77b4" barSize="20%" />
        <Bar dataKey="girls" name="Girls" fill="#fd7f0e" barSize="20%" />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default App
*/
