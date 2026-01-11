import './employersListItem.css'


const EmployersListItem =(props)=>{

    const {name, salary,onDelet,onToggleProp,increase,rise} = props;
    let className = 'list-group-item d-flex justify-content-between';

    if(increase){
        className += ' increase'
    }
    if (rise){
        className+= ' like'
    }
    return(
        <li className= {className}>
            <span onClick={onToggleProp} className="list-group-item-label" data-toggle='rise'>{name}</span>
            <input type="text" className="list-group-item-input" defaultValue={salary+'$'}/>
            <div className="d-flex justify-content-center align-item-center">
                <button type="button" className="btn-cookie btn-sm" onClick={onToggleProp} data-toggle='increase'>
                    <i className="fas fa-cookie"></i>
                </button>
                <button type="button" className="btn-trash btn-sm" onClick={onDelet}>
                    <i className="fas fa-trash"></i>
                </button>
                <i className="fas fa-star"></i>
            </div>
        </li>
    );
    
}


export default EmployersListItem 