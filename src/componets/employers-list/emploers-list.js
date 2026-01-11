import EmployersListItem from '../employersLIst-item/emploersListItem'; 
import './employers-list.css'


const EmployersList = ({data,onDelet, onToggleProp})=>{
    const elements = data.map(elem =>{
        const {id,...item} = elem;
        return(
            <EmployersListItem 
            key={id}
            {...item}
            onDelet = {()=> onDelet(id)}
            onToggleProp={(e)=> onToggleProp(id,e.currentTarget.getAttribute('data-toggle'))}
            />
        );
    })

            
    return(
        <ul className="app-list list-group">
            {elements}
        </ul>
    );
}


export default EmployersList