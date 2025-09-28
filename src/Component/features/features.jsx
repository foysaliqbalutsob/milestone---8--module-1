import { CircleCheckBigIcon } from 'lucide-react';
import React from 'react';

const Features = ({features}) => {
    console.log(features);
    return (
        <div className=''>
            <p className='flex gap-2'><CircleCheckBigIcon></CircleCheckBigIcon> {features}</p>
            
        </div>
    );
};

export default Features;