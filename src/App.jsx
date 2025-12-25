import React from 'react'
import useCounterStore from './Store/CounterStore'
import useLightStore from './StoreOn&Off/LightStore'


const App = () => {

  const count =  useCounterStore((state) => state.count)

  const increase = useCounterStore((state) => state.increase)

  //Light stor 
  const isOn= useLightStore((state) => state.isOn)
  const toggle = useLightStore((state) => state.toggle)
  return (
    <div style={{ padding: '40px' }}>
     <h1>Count:{count}</h1>
     <button onClick={increase}>Increase</button>



     <>
     <h1>Light is on {isOn ? 'ON' : 'OFF'}</h1>
     <button onClick={toggle}>{isOn ? 'OFF' : 'ON'}</button>
     </>
    </div>
  )
}

export default App