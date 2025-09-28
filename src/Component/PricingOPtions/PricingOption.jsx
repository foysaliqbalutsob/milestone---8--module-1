import React, { use } from 'react';
import Membership from './Membership/Membership';
import DaisyCard from '../daisyCar/DaisyCard';

const PricingOption = ({priceOption }) => {
    const option = use(priceOption)
    console.log(option)

    return (
        <div>
            <h2 className='text-5xl'>Got Your Membership</h2>
            <div className=' grid lg:grid-cols-3 gap-5  p-4 '>
                {
                    option.map(membership => <DaisyCard key={membership.id} membership={membership} ></DaisyCard>)
                }
            </div>
            
        </div>
    );
};

export default PricingOption;