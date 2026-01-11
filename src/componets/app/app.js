import { Component } from 'react';

import AppInfo from '../app-info/app-info';
import SearchPanel from '../search-panel/search';
import AppFilter from '../app-filter/app-filter';
import EmployersList from '../employers-list/emploers-list';
import EmployersAddForm from '../employersAddForm/employersAddForm';  

import './app.css';


class App extends Component{
  constructor(props){
    super(props)
    this.state = {
        data : [ 
        {name:'Emir S.', salary: 8000, increase: false,rise:false, id:1},
        {name:'Jhon C.',salary:9000, increase: false,rise:false, id:2},
        {name:'Alex', salary:1900, increase: false,rise:false, id:3},
        {name:'Serkan T.',salary:900, includes:false,rise:false,id:4},
      ],
      term : '',
      filter: ''
    }
    this.maxID = 5
  }
  addEmpoloyess = (name,salary)=>{
    if(name.trim()=== ''&& salary.trim() ==='') return;
    const newItem = {
      name,
      salary,
      increase: false,
      rise:false,
      id:this.maxID++
    }
    this.setState(({data}) =>{
      const newArry = [...data,newItem] 
      return {
        data:newArry
      }

    })
  }

  deletEmoloyees = (id)=>{
    this.setState(state => ({
      data: state.data.filter(item=> item.id !== id)
    }))
  }

  onToggleProp = (id,prop)=>{
    this.setState(({data}) =>({
      data:data.map(item =>{
        if(item.id === id){
          return{...item,[prop]:!item[prop]}
        }
        return item
      })
    }))
  }
  searchEmployees =(item, term)=>{
    if (item.length === 0){
      return item
    }
    return item.filter(elem =>{
      return elem.name.toLowerCase().startsWith(term.toLowerCase())
    })
  }
  onUpdateSearch=(term)=>{
    this.setState({term});
  }

  filterPost=(items,filter)=>{
    switch(filter){
      case 'rise':
        return items.filter(item => item.rise)
      case 'moreThen1000':
        return items.filter(item => item.salary > 1000)
      default:
        return items  
    }
  }

  onUpdateFilter=(filter)=>{
    this.setState({filter})
  }

  render(){
    const {data, term,filter} = this.state
    const employees = this.state.data.length;
    const increased = this.state.data.filter(item=> item.increase).length;
    const visibleData = this.filterPost(this.searchEmployees(data,term), filter)

    return(
      <div className="app">
        <AppInfo 
          employees={employees}
          increased={increased}/>
        <div className="searchPanel">
          <SearchPanel onUpdateSearch={this.onUpdateSearch}/>
          <AppFilter filter ={this.state.filter} onUpdateFilter={this.onUpdateFilter}/>
        </div>
        <EmployersList
          data={visibleData} 
          onDelet={this.deletEmoloyees}
          onToggleProp={this.onToggleProp}/>
        <EmployersAddForm onAdd={this.addEmpoloyess}/>
      </div>  
    );
  }
}

export default App