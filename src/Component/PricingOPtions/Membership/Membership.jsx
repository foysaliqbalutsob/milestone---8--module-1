import React from 'react';
import Features from '../../features/features';
import DaisyCard from '../../daisyCar/DaisyCard';


const Membership = ({membership}) => {
    console.log(membership);
    const {name, id, description, price, features} = membership
    return (
        <div className='flex flex-1'>
            <div className=' shadow-2xs  bg-cyan-700 p-4 rounded-2xl  '>
                <h1 className='flex justify-center text-5xl'>{name} </h1>
                <h1 className='font-[30px] text-3xl flex justify-center '>{price}</h1>
                <div>
                    <p className='rounded-3xl p-2 flex justify-center bg-gray-500 '>{description}</p>
                    {
                        features.map((features,index) =>
                            // <DaisyCard key= {index} features = {features} ></DaisyCard>
                             <Features key={index} features = {features} >
                               

                             </Features>
                        )
                    }
                    <button className='btn w-full btn-primary rounded-2xl mt-2 '>Subscribe now</button>
                        

                       
                            
                </div>
            </div>
            
            
        </div>
    );
};

export default Membership;