
import { Suspense } from 'react'
import './App.css'
import DaisyNav from './Component/DaisyNav'
import NavBar from './Component/NavBar/NavBar'
import PricingOption from './Component/PricingOPtions/PricingOption'


const priceOption = fetch('pricePlan.json').then(res =>res.json())

function App() {
  return (
    <>
    {/* <DaisyNav></DaisyNav> */}
    <NavBar></NavBar>




  <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row">
    <img
      src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">Box Office News!</h1>
      <p className="py-6">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
      <button className="btn btn-primary">Get Started</button>
    </div>
  </div>
</div>
<Suspense fallback ={<span className="loading loading-bars loading-lg">
</span>
}>
  <PricingOption priceOption  ={priceOption } ></PricingOption>



</Suspense>
      
    </>
  )
}

export default App
