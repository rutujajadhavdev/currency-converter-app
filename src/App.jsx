import { useState } from 'react'

import './App.css'
import {InputBox} from './components/index'
import useCurrencyInfo from './customHooks/useCurrencyInfo'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState('usd')
  const [to, setTo] = useState('inr')
  const [convertedAmount, setConvertedAmount] = useState(0)


  const currencyInfo = useCurrencyInfo(from)
  const  options =  Object.keys(currencyInfo) // options from data set

//--------------------swapping method---------------------
  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }
//---------------------conversion-----------------------
  const convert = () => {
    setConvertedAmount((amount * currencyInfo[to]).toFixed(2)) //2 decimal places
  }
  return (

      <div className='w-full h-screen flex flex-wrap items-center justify-center bg-cover bg-no-repeat' style={{ backgroundImage: "url('/bg.jpg')" }}>

        <div className='w-full'>
          <div className='w-full max-w-md mx-auto border border-gray-50 rounded-lg p-5 backdrop-blur-sm bg-white/30'>
          <h1 className='text-2xl  text-white   font-bold text-center mb-4 '>Currency Converter</h1>
          <form onSubmit={(e)=> {
            e.preventDefault();
            convert();

          }}>
            <div className='w-full mb-1 '>
              <InputBox 
              label='from'
              amount={amount}
              currencyOptions={options}
              onCurrencyChange={(currency) => setFrom(currency)}  
              onAmountChange={(amount) => setAmount(amount)}
              selectedCurrency={from}
              />
            </div>
            <div className='relative w-full h-0.5'>
              <button
              className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white text-white rounded-md bg-[#35d4d4] px-2 py-0.5'
              onClick={swap}>Swap</button>
            </div>
             <div className='w-full mb-1 '>
              <InputBox 
              label='to'
              amount={convertedAmount}
              amountDisabled={true} //can be written as just amountDisabled
              currencyOptions={options}
              onCurrencyChange={(currency) => setTo(currency)}  
              onAmountChange={(amount) => setConvertedAmount(amount)}
              selectedCurrency={to}
              />
            </div>  
            <button className='w-full bg-[#35d4d4] text-white py-1.5 rounded-md mt-3 hover:bg-[#29a3a3] transition'
            type='submit'>Convert</button>
          </form>
          </div>
        </div>
      </div>
      
  )
}

export default App
