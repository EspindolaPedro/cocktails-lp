import gsap from 'gsap'
import { ScrollTrigger, SplitText} from 'gsap/all'


gsap.registerPlugin(ScrollTrigger, SplitText)


function App() {

  return (
    <>
     <div className='text-3xl text-indigo-300 flex-center h-screen'>
      
      <h1 className='txt-3xl text-indigo-300'>Hello gsap!</h1>

     </div>
    </>
  )
}

export default App
