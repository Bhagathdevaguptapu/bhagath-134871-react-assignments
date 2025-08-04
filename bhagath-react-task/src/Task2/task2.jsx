import React from 'react'
import { useState } from 'react'

export default function task2() {

    const [employee, setEmployee] = useState([{
        'id' : 1,
        'name' : 'Bhagath',
        'salary' : 25000
    },{
        'id' : 2,
        'name' : 'Krishna',
        'salary' : 26500
    },{
        'id' : 3,
        'name' : 'Vamsi',
        'salary' : 26000
    },{
        'id' : 4,
        'name' : 'Deva',
        'salary' : 25800
    }]);

    const showEmpId = (emp) =>{
        console.log(emp.id);
    }

  return (
    <div>
      <table border="1" cellPadding="10" cellSpacing="0" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employee.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.salary}</td>
              <td>
                <button onClick={() => showEmpId(emp)}>Update</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
