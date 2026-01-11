import { Component } from 'react';
import './employersAddForm.css'

class EmployersAddForm extends Component{
    constructor(props){
        super(props)
        this.state={
            name:'',
            salary:''
        }
    }

    onValueChange = (elem)=>{
        this.setState({
            [elem.target.name]:elem.target.value
        })
    }

    onSubmit = (elem)=>{
        elem.preventDefault();
        this.props.onAdd(this.state.name, this.state.salary);
        this.setState({
            name:'',
            salary:''
        })
    }

    render(){
        const {name,salary} = this.state
        return(
            <div className="app-add-form">
                <h3>Добавить нового сотрудника</h3>
                <form className="add-form d-flex">
                    <input type="text"
                            className="form-control new-post-label"
                            placeholder="Как его зовут ?"
                            onChange={this.onValueChange}
                            name='name' 
                            value={name}/>
                    <input type="text"
                            className="form-control new-post-label"
                            placeholder="З/П в $"
                            onChange={this.onValueChange} 
                            name='salary'
                            value={salary}/>
                    <button onClick={this.onSubmit} type="submit" className="btn btn-outline-light">Добавить</button>              
                </form>
            </div>
        );
    }
}

export default EmployersAddForm