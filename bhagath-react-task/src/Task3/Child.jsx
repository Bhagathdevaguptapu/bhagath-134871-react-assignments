import React from 'react'
import { useState } from 'react';
export default function Child(props) {

    const a = props.a;
    const b = props.b;
    const [result, setResult] = useState(null);

    const operations  = (op) => {
        let res;
        if (op === '+') res = a + b;
        else if (op === '-') res = a - b;
        else if (op === '*') res = a * b;

        setResult(res);
    };

    return (
        
        <div>
            <button onClick={() => operations('+')}>Addition +</button> <br/>
            <button onClick={() => operations('-')}>Subtraction -</button> <br/>
            <button onClick={() => operations('*')}>Multiplication *</button> <br/>

            <div>Result: {result}</div>
        </div>
    );
}
